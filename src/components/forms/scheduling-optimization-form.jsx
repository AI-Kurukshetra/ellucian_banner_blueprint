'use client'

import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { FormError } from '@/components/ui/form-error'
import { SearchableSelect } from '@/components/ui/searchable-select'
import { applySchedulingSuggestion } from '@/lib/actions/scheduling'
import { applySchedulingSuggestionSchema } from '@/lib/validations/scheduling'

function recommendationLabel(recommendation) {
  const section = recommendation.section_label || recommendation.course_code || recommendation.section_id
  return `${section} -> ${recommendation.suggested_room_label}`
}

export function SchedulingOptimizationForm({ recommendations }) {
  const actionable = useMemo(
    () => (recommendations || []).filter((item) => item.suggested_room_id && item.section_id),
    [recommendations],
  )

  const form = useForm({
    resolver: zodResolver(applySchedulingSuggestionSchema),
    defaultValues: {
      sectionId: actionable?.[0]?.section_id || '',
      suggestedRoomId: actionable?.[0]?.suggested_room_id || '',
      reason: actionable?.[0]?.reason || '',
    },
  })
  const [selectedRecommendationId, setSelectedRecommendationId] = useState(actionable?.[0]?.id || '')

  function syncSelection(value) {
    const selected = actionable.find((item) => item.id === value)
    if (!selected) return

    form.setValue('sectionId', selected.section_id, { shouldValidate: true })
    form.setValue('suggestedRoomId', selected.suggested_room_id, { shouldValidate: true })
    if (!form.getValues('reason')) {
      form.setValue('reason', selected.reason || '', { shouldValidate: false })
    }
  }

  async function onSubmit(values) {
    const result = await applySchedulingSuggestion(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not apply suggestion')
      return
    }

    toast.success('Scheduling optimization applied')
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">AI Scheduling Optimizer</h3>
      <p className="text-xs text-slate-500">Select a recommendation to auto-apply improved room assignment and seat availability.</p>

      <div>
        <label htmlFor="recommendation" className="text-sm font-medium text-slate-700">Recommendation</label>
        <SearchableSelect
          id="recommendation"
          value={selectedRecommendationId}
          onChange={(value) => {
            setSelectedRecommendationId(value)
            syncSelection(value)
          }}
          options={actionable.map((item) => ({
            value: item.id,
            label: recommendationLabel(item),
            keywords: `${item.section_label || ''} ${item.course_code || ''} ${item.suggested_room_label || ''}`,
          }))}
          placeholder={actionable.length ? 'Select recommendation' : 'No recommendations available'}
          searchPlaceholder="Search section, course, or suggested room"
          disabled={!actionable.length}
        />
      </div>

      <input type="hidden" {...form.register('sectionId')} />
      <input type="hidden" {...form.register('suggestedRoomId')} />
      <FormError message={form.formState.errors.sectionId?.message || form.formState.errors.suggestedRoomId?.message} />

      <div>
        <label htmlFor="reason" className="text-sm font-medium text-slate-700">Implementation note</label>
        <textarea
          id="reason"
          rows={3}
          className="field-textarea"
          placeholder="Optional admin note for audit trail"
          {...form.register('reason')}
        />
        <FormError message={form.formState.errors.reason?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting || !actionable.length}>
        {form.formState.isSubmitting ? 'Applying...' : 'Apply Optimization'}
      </Button>

      {!actionable.length ? (
        <p className="rounded-xl border border-dashed border-slate-300 px-3 py-3 text-xs text-slate-500">
          No optimization moves available right now. Scheduling appears balanced for current demand.
        </p>
      ) : null}
    </form>
  )
}

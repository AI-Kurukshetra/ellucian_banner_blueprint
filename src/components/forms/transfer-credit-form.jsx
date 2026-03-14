'use client'

import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { FormError } from '@/components/ui/form-error'
import { evaluateTransferCredit } from '@/lib/actions/transfer-credits'
import { transferCreditEvaluationSchema } from '@/lib/validations/transfer-credit'

export function TransferCreditForm({ credits }) {
  const pending = useMemo(() => (credits || []).filter((item) => item.status === 'pending'), [credits])

  const form = useForm({
    resolver: zodResolver(transferCreditEvaluationSchema),
    defaultValues: {
      transferCreditId: pending?.[0]?.id || credits?.[0]?.id || '',
      status: 'approved',
      creditsAccepted: 3,
      mappedCourseCode: '',
      evaluatorNotes: '',
    },
  })

  async function onSubmit(values) {
    const result = await evaluateTransferCredit(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not evaluate transfer credit')
      return
    }

    toast.success('Transfer credit updated')
    form.reset({
      transferCreditId: pending?.[0]?.id || credits?.[0]?.id || '',
      status: 'approved',
      creditsAccepted: 3,
      mappedCourseCode: '',
      evaluatorNotes: '',
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Evaluate Transfer Credit</h3>

      <div>
        <label htmlFor="transferCreditId" className="text-sm font-medium text-slate-700">Record</label>
        <ControlledSearchableSelect
          control={form.control}
          name="transferCreditId"
          id="transferCreditId"
          options={(credits || []).map((item) => ({
            value: item.id,
            label: `${item.student_name || item.student_id} · ${item.source_course_code} (${item.status})`,
            keywords: `${item.student_name || ''} ${item.student_id || ''} ${item.source_course_code || ''} ${item.status || ''}`,
          }))}
          placeholder={credits?.length ? 'Select transfer record' : 'No transfer records found'}
          searchPlaceholder="Search student, course, or status"
          disabled={!credits?.length}
        />
        <FormError message={form.formState.errors.transferCreditId?.message} />
      </div>

      <div>
        <label htmlFor="status" className="text-sm font-medium text-slate-700">Decision</label>
        <ControlledSearchableSelect
          control={form.control}
          name="status"
          id="status"
          options={[
            { value: 'approved', label: 'Approved' },
            { value: 'denied', label: 'Denied' },
            { value: 'applied', label: 'Applied to Degree Plan' },
          ]}
          searchPlaceholder="Search decision"
        />
        <FormError message={form.formState.errors.status?.message} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="creditsAccepted" className="text-sm font-medium text-slate-700">Accepted credits</label>
          <input id="creditsAccepted" type="number" step="0.5" min="0" max="10" className="field-input" {...form.register('creditsAccepted')} />
          <FormError message={form.formState.errors.creditsAccepted?.message} />
        </div>
        <div>
          <label htmlFor="mappedCourseCode" className="text-sm font-medium text-slate-700">Mapped course code</label>
          <input id="mappedCourseCode" className="field-input" placeholder="ENG 250" {...form.register('mappedCourseCode')} />
          <FormError message={form.formState.errors.mappedCourseCode?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="evaluatorNotes" className="text-sm font-medium text-slate-700">Evaluator notes</label>
        <textarea id="evaluatorNotes" rows={3} className="field-textarea" {...form.register('evaluatorNotes')} />
        <FormError message={form.formState.errors.evaluatorNotes?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Saving...' : 'Save Decision'}
      </Button>
    </form>
  )
}

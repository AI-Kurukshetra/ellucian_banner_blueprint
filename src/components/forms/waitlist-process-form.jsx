'use client'

import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { FormError } from '@/components/ui/form-error'
import { processWaitlist } from '@/lib/actions/waitlist'
import { waitlistProcessSchema } from '@/lib/validations/waitlist'

export function WaitlistProcessForm({ waitlisted }) {
  const actionable = useMemo(() => (waitlisted || []).filter((item) => Number(item.seats_available || 0) > 0), [waitlisted])

  const form = useForm({
    resolver: zodResolver(waitlistProcessSchema),
    defaultValues: {
      enrollmentId: actionable?.[0]?.id || waitlisted?.[0]?.id || '',
    },
  })

  async function onSubmit(values) {
    const result = await processWaitlist(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Unable to process waitlist')
      return
    }

    toast.success('Waitlisted student enrolled')
    form.reset({ enrollmentId: actionable?.[0]?.id || waitlisted?.[0]?.id || '' })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Waitlist Processor</h3>
      <p className="text-xs text-slate-500">Promote first-come waitlisted records when seats are available.</p>

      <div>
        <label htmlFor="enrollmentId" className="text-sm font-medium text-slate-700">Waitlisted enrollment</label>
        <ControlledSearchableSelect
          control={form.control}
          name="enrollmentId"
          id="enrollmentId"
          options={(waitlisted || []).map((item) => ({
            value: item.id,
            label: `${item.student_name} · ${item.course_code} · seats: ${item.seats_available ?? 0}`,
            keywords: `${item.student_name || ''} ${item.course_code || ''} ${item.seats_available ?? 0}`,
          }))}
          placeholder={waitlisted?.length ? 'Select waitlisted enrollment' : 'No waitlisted enrollments'}
          searchPlaceholder="Search student or course"
          disabled={!waitlisted?.length}
        />
        <FormError message={form.formState.errors.enrollmentId?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Processing...' : 'Promote to Enrolled'}
      </Button>
    </form>
  )
}

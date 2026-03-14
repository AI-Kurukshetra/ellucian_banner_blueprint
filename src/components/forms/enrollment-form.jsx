'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { FormError } from '@/components/ui/form-error'
import { createEnrollment } from '@/lib/actions/enrollments'
import { enrollmentSchema } from '@/lib/validations/enrollment'

export function EnrollmentForm({ sections }) {
  const form = useForm({
    resolver: zodResolver(enrollmentSchema),
    defaultValues: {
      sectionId: sections?.[0]?.id || '',
      status: 'enrolled',
      notes: '',
    },
  })

  async function onSubmit(values) {
    const result = await createEnrollment(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Unable to enroll')
      return
    }

    toast.success('Enrollment request submitted')
    form.reset({ sectionId: sections?.[0]?.id || '', status: 'enrolled', notes: '' })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" noValidate>
      <h3 className="font-semibold text-slate-900">Register Course Section</h3>

      <div>
        <label htmlFor="sectionId" className="text-sm font-medium text-slate-700">
          Section
        </label>
        <select
          id="sectionId"
          {...form.register('sectionId')}
          className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
        >
          {(sections || []).map((section) => (
            <option key={section.id} value={section.id}>
              {section.course_code} · {section.course_title} ({section.section_code})
            </option>
          ))}
        </select>
        <FormError message={form.formState.errors.sectionId?.message} />
      </div>

      <div>
        <label htmlFor="status" className="text-sm font-medium text-slate-700">
          Status
        </label>
        <select id="status" {...form.register('status')} className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm">
          <option value="enrolled">Enroll</option>
          <option value="waitlisted">Waitlist</option>
        </select>
        <FormError message={form.formState.errors.status?.message} />
      </div>

      <div>
        <label htmlFor="notes" className="text-sm font-medium text-slate-700">
          Notes (optional)
        </label>
        <textarea
          id="notes"
          rows={3}
          {...form.register('notes')}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          placeholder="Any scheduling constraints..."
        />
        <FormError message={form.formState.errors.notes?.message} />
      </div>

      <Button type="submit" disabled={form.formState.isSubmitting} className="w-full">
        {form.formState.isSubmitting ? 'Submitting...' : 'Submit Request'}
      </Button>
    </form>
  )
}

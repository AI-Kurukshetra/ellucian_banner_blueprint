'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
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
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Register Course Section</h3>

      <div>
        <label htmlFor="sectionId" className="text-sm font-medium text-slate-700">
          Section
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="sectionId"
          id="sectionId"
          options={(sections || []).map((section) => ({
            value: section.id,
            label: `${section.course_code} · ${section.course_title} (${section.section_code})`,
            keywords: `${section.course_code} ${section.section_code} ${section.course_title}`,
          }))}
          placeholder={sections?.length ? 'Select a section' : 'No sections available'}
          searchPlaceholder="Search course code, title, or section"
          disabled={!sections?.length}
        />
        <FormError message={form.formState.errors.sectionId?.message} />
      </div>

      <div>
        <label htmlFor="status" className="text-sm font-medium text-slate-700">
          Status
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="status"
          id="status"
          options={[
            { value: 'enrolled', label: 'Enroll' },
            { value: 'waitlisted', label: 'Waitlist' },
          ]}
          searchPlaceholder="Search status"
        />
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
          className="field-textarea"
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

'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { FormError } from '@/components/ui/form-error'
import { updateStudentRisk } from '@/lib/actions/admin'
import { studentRiskSchema } from '@/lib/validations/admin'

export function StudentRiskForm({ students }) {
  const form = useForm({
    resolver: zodResolver(studentRiskSchema),
    defaultValues: {
      studentId: students?.[0]?.id || '',
      riskLevel: 'at-risk',
      note: '',
    },
  })

  async function onSubmit(values) {
    const result = await updateStudentRisk(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not update student')
      return
    }

    toast.success('Risk level updated')
    form.reset({ studentId: students?.[0]?.id || '', riskLevel: 'at-risk', note: '' })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Intervention Update</h3>

      <div>
        <label htmlFor="student-risk" className="text-sm font-medium text-slate-700">
          Student
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="studentId"
          id="student-risk"
          options={(students || []).map((student) => ({
            value: student.id,
            label: `${student.first_name} ${student.last_name}`.trim(),
            keywords: `${student.first_name} ${student.last_name} ${student.email || ''}`,
          }))}
          placeholder={students?.length ? 'Select student' : 'No students found'}
          searchPlaceholder="Search student name or email"
          disabled={!students?.length}
        />
        <FormError message={form.formState.errors.studentId?.message} />
      </div>

      <div>
        <label htmlFor="riskLevel" className="text-sm font-medium text-slate-700">
          Risk level
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="riskLevel"
          id="riskLevel"
          options={[
            { value: 'on-track', label: 'On track' },
            { value: 'at-risk', label: 'At risk' },
            { value: 'critical', label: 'Critical' },
          ]}
          searchPlaceholder="Search risk level"
        />
        <FormError message={form.formState.errors.riskLevel?.message} />
      </div>

      <div>
        <label htmlFor="note" className="text-sm font-medium text-slate-700">
          Note
        </label>
        <textarea
          id="note"
          rows={3}
          {...form.register('note')}
          className="field-textarea"
          placeholder="Meeting planned with student success office"
        />
        <FormError message={form.formState.errors.note?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Updating...' : 'Update Risk'}
      </Button>
    </form>
  )
}

'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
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
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" noValidate>
      <h3 className="font-semibold text-slate-900">Intervention Update</h3>

      <div>
        <label htmlFor="student-risk" className="text-sm font-medium text-slate-700">
          Student
        </label>
        <select
          id="student-risk"
          {...form.register('studentId')}
          className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
        >
          {(students || []).map((student) => (
            <option key={student.id} value={student.id}>
              {student.first_name} {student.last_name}
            </option>
          ))}
        </select>
        <FormError message={form.formState.errors.studentId?.message} />
      </div>

      <div>
        <label htmlFor="riskLevel" className="text-sm font-medium text-slate-700">
          Risk level
        </label>
        <select id="riskLevel" {...form.register('riskLevel')} className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm">
          <option value="on-track">On track</option>
          <option value="at-risk">At risk</option>
          <option value="critical">Critical</option>
        </select>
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
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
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

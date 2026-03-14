'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { FormError } from '@/components/ui/form-error'
import { submitAttendance } from '@/lib/actions/grades'
import { attendanceSchema } from '@/lib/validations/grade'

export function AttendanceForm({ sections, students }) {
  const form = useForm({
    resolver: zodResolver(attendanceSchema),
    defaultValues: {
      sectionId: sections?.[0]?.id || '',
      studentId: students?.[0]?.id || '',
      status: 'present',
      sessionDate: new Date().toISOString().slice(0, 10),
    },
  })

  async function onSubmit(values) {
    const result = await submitAttendance(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not mark attendance')
      return
    }

    toast.success('Attendance updated')
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" noValidate>
      <h3 className="font-semibold text-slate-900">Mark Attendance</h3>

      <div>
        <label htmlFor="attendance-section" className="text-sm font-medium text-slate-700">
          Section
        </label>
        <select
          id="attendance-section"
          {...form.register('sectionId')}
          className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
        >
          {(sections || []).map((section) => (
            <option key={section.id} value={section.id}>
              {section.course_code} · {section.section_code}
            </option>
          ))}
        </select>
        <FormError message={form.formState.errors.sectionId?.message} />
      </div>

      <div>
        <label htmlFor="attendance-student" className="text-sm font-medium text-slate-700">
          Student
        </label>
        <select
          id="attendance-student"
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
        <label htmlFor="sessionDate" className="text-sm font-medium text-slate-700">
          Session date
        </label>
        <input
          id="sessionDate"
          type="date"
          {...form.register('sessionDate')}
          className="mt-1 h-10 w-full rounded-md border border-slate-300 px-3 text-sm"
        />
        <FormError message={form.formState.errors.sessionDate?.message} />
      </div>

      <div>
        <label htmlFor="status" className="text-sm font-medium text-slate-700">
          Status
        </label>
        <select id="status" {...form.register('status')} className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm">
          <option value="present">Present</option>
          <option value="late">Late</option>
          <option value="excused">Excused</option>
          <option value="absent">Absent</option>
        </select>
        <FormError message={form.formState.errors.status?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Saving...' : 'Save Attendance'}
      </Button>
    </form>
  )
}

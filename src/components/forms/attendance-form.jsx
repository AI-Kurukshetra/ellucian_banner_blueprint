'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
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
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Mark Attendance</h3>

      <div>
        <label htmlFor="attendance-section" className="text-sm font-medium text-slate-700">
          Section
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="sectionId"
          id="attendance-section"
          options={(sections || []).map((section) => ({
            value: section.id,
            label: `${section.course_code} · ${section.section_code}`,
            keywords: `${section.course_code} ${section.section_code}`,
          }))}
          placeholder={sections?.length ? 'Select section' : 'No sections found'}
          searchPlaceholder="Search section or course code"
          disabled={!sections?.length}
        />
        <FormError message={form.formState.errors.sectionId?.message} />
      </div>

      <div>
        <label htmlFor="attendance-student" className="text-sm font-medium text-slate-700">
          Student
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="studentId"
          id="attendance-student"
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
        <label htmlFor="sessionDate" className="text-sm font-medium text-slate-700">
          Session date
        </label>
        <input
          id="sessionDate"
          type="date"
          {...form.register('sessionDate')}
          className="field-input"
        />
        <FormError message={form.formState.errors.sessionDate?.message} />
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
            { value: 'present', label: 'Present' },
            { value: 'late', label: 'Late' },
            { value: 'excused', label: 'Excused' },
            { value: 'absent', label: 'Absent' },
          ]}
          searchPlaceholder="Search attendance status"
        />
        <FormError message={form.formState.errors.status?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Saving...' : 'Save Attendance'}
      </Button>
    </form>
  )
}

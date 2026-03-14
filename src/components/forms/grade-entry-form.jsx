'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { FormError } from '@/components/ui/form-error'
import { submitGrade } from '@/lib/actions/grades'
import { gradeEntrySchema } from '@/lib/validations/grade'

export function GradeEntryForm({ sections, students }) {
  const form = useForm({
    resolver: zodResolver(gradeEntrySchema),
    defaultValues: {
      sectionId: sections?.[0]?.id || '',
      studentId: students?.[0]?.id || '',
      letterGrade: 'B',
      feedback: '',
    },
  })

  async function onSubmit(values) {
    const result = await submitGrade(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not submit grade')
      return
    }

    toast.success('Grade submitted')
    form.reset({ sectionId: sections?.[0]?.id || '', studentId: students?.[0]?.id || '', letterGrade: 'B', feedback: '' })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Grade Entry</h3>

      <div>
        <label htmlFor="grade-section" className="text-sm font-medium text-slate-700">
          Section
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="sectionId"
          id="grade-section"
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
        <label htmlFor="student" className="text-sm font-medium text-slate-700">
          Student
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="studentId"
          id="student"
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
        <label htmlFor="letterGrade" className="text-sm font-medium text-slate-700">
          Grade
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="letterGrade"
          id="letterGrade"
          options={['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'].map((grade) => ({
            value: grade,
            label: grade,
          }))}
          searchPlaceholder="Search grade"
        />
        <FormError message={form.formState.errors.letterGrade?.message} />
      </div>

      <div>
        <label htmlFor="feedback" className="text-sm font-medium text-slate-700">
          Feedback
        </label>
        <textarea
          id="feedback"
          rows={3}
          {...form.register('feedback')}
          className="field-textarea"
          placeholder="Optional qualitative feedback"
        />
        <FormError message={form.formState.errors.feedback?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Saving...' : 'Submit Grade'}
      </Button>
    </form>
  )
}

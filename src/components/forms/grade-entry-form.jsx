'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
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
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" noValidate>
      <h3 className="font-semibold text-slate-900">Grade Entry</h3>

      <div>
        <label htmlFor="grade-section" className="text-sm font-medium text-slate-700">
          Section
        </label>
        <select
          id="grade-section"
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
        <label htmlFor="student" className="text-sm font-medium text-slate-700">
          Student
        </label>
        <select id="student" {...form.register('studentId')} className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm">
          {(students || []).map((student) => (
            <option key={student.id} value={student.id}>
              {student.first_name} {student.last_name}
            </option>
          ))}
        </select>
        <FormError message={form.formState.errors.studentId?.message} />
      </div>

      <div>
        <label htmlFor="letterGrade" className="text-sm font-medium text-slate-700">
          Grade
        </label>
        <select
          id="letterGrade"
          {...form.register('letterGrade')}
          className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
        >
          {['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'].map((grade) => (
            <option key={grade} value={grade}>
              {grade}
            </option>
          ))}
        </select>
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
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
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

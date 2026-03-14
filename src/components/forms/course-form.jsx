'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { Input } from '@/components/ui/input'
import { FormError } from '@/components/ui/form-error'
import { createCourse } from '@/lib/actions/admin'
import { createCourseSchema } from '@/lib/validations/admin'

export function CourseForm({ departments, terms }) {
  const form = useForm({
    resolver: zodResolver(createCourseSchema),
    defaultValues: {
      courseCode: '',
      title: '',
      credits: 3,
      departmentId: departments?.[0]?.id || '',
      termId: terms?.[0]?.id || '',
    },
  })

  async function onSubmit(values) {
    const result = await createCourse(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not create course')
      return
    }

    toast.success('Course created')
    form.reset({
      courseCode: '',
      title: '',
      credits: 3,
      departmentId: departments?.[0]?.id || '',
      termId: terms?.[0]?.id || '',
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Create Course</h3>

      <div>
        <label htmlFor="courseCode" className="text-sm font-medium text-slate-700">
          Course code
        </label>
        <Input id="courseCode" {...form.register('courseCode')} className="mt-1" placeholder="CSE 305" />
        <FormError message={form.formState.errors.courseCode?.message} />
      </div>

      <div>
        <label htmlFor="title" className="text-sm font-medium text-slate-700">
          Title
        </label>
        <Input id="title" {...form.register('title')} className="mt-1" placeholder="Cloud Infrastructure" />
        <FormError message={form.formState.errors.title?.message} />
      </div>

      <div>
        <label htmlFor="credits" className="text-sm font-medium text-slate-700">
          Credits
        </label>
        <Input id="credits" type="number" min="1" max="6" {...form.register('credits')} className="mt-1" />
        <FormError message={form.formState.errors.credits?.message} />
      </div>

      <div>
        <label htmlFor="departmentId" className="text-sm font-medium text-slate-700">
          Department
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="departmentId"
          id="departmentId"
          options={(departments || []).map((department) => ({
            value: department.id,
            label: department.name,
            keywords: department.name,
          }))}
          placeholder={departments?.length ? 'Select department' : 'No departments found'}
          searchPlaceholder="Search department"
          disabled={!departments?.length}
        />
        <FormError message={form.formState.errors.departmentId?.message} />
      </div>

      <div>
        <label htmlFor="termId" className="text-sm font-medium text-slate-700">
          Term
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="termId"
          id="termId"
          options={(terms || []).map((term) => ({
            value: term.id,
            label: term.name,
            keywords: term.name,
          }))}
          placeholder={terms?.length ? 'Select term' : 'No terms found'}
          searchPlaceholder="Search term"
          disabled={!terms?.length}
        />
        <FormError message={form.formState.errors.termId?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Creating...' : 'Create Course'}
      </Button>
    </form>
  )
}

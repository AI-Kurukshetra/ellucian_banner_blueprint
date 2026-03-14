'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { FormError } from '@/components/ui/form-error'
import { requestDataExport } from '@/lib/actions/data-tools'
import { dataExportSchema } from '@/lib/validations/data-tools'

export function DataExportForm() {
  const form = useForm({
    resolver: zodResolver(dataExportSchema),
    defaultValues: {
      entity: 'students',
    },
  })

  async function onSubmit(values) {
    const result = await requestDataExport(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not prepare export')
      return
    }

    toast.success(`Export ready for ${result.entity}`)
    window.open(result.downloadUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Data Export</h3>

      <div>
        <label htmlFor="entity" className="text-sm font-medium text-slate-700">Entity</label>
        <ControlledSearchableSelect
          control={form.control}
          name="entity"
          id="entity"
          options={[
            { value: 'students', label: 'Students' },
            { value: 'courses', label: 'Courses' },
            { value: 'enrollments', label: 'Enrollments' },
            { value: 'grades', label: 'Grades' },
            { value: 'payments', label: 'Payments' },
            { value: 'financial_aid', label: 'Financial Aid' },
            { value: 'transfer_credits', label: 'Transfer Credits' },
            { value: 'calendar_events', label: 'Calendar Events' },
          ]}
          searchPlaceholder="Search export entity"
        />
        <FormError message={form.formState.errors.entity?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Preparing...' : 'Download CSV'}
      </Button>
    </form>
  )
}

'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { FormError } from '@/components/ui/form-error'
import { updateDocumentStatus } from '@/lib/actions/documents'
import { updateDocumentStatusSchema } from '@/lib/validations/document'

export function AdminDocumentReviewForm({ documents }) {
  const form = useForm({
    resolver: zodResolver(updateDocumentStatusSchema),
    defaultValues: {
      documentId: documents?.[0]?.id || '',
      status: 'approved',
      note: '',
    },
  })

  async function onSubmit(values) {
    const result = await updateDocumentStatus(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Unable to update document')
      return
    }

    toast.success('Document status updated')
    form.reset({
      documentId: documents?.[0]?.id || '',
      status: 'approved',
      note: '',
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Document Review</h3>
      <p className="text-xs text-slate-500">Approve, deny, or reset uploaded student documents.</p>

      <div>
        <label htmlFor="documentId" className="text-sm font-medium text-slate-700">Document</label>
        <ControlledSearchableSelect
          control={form.control}
          name="documentId"
          id="documentId"
          options={(documents || []).map((item) => ({
            value: item.id,
            label: `${item.student_name || item.student_id} · ${item.document_type} (${item.status})`,
            keywords: `${item.student_name || ''} ${item.student_id || ''} ${item.document_type || ''} ${item.status || ''}`,
          }))}
          placeholder={documents?.length ? 'Select document' : 'No documents found'}
          searchPlaceholder="Search student, type, or status"
          disabled={!documents?.length}
        />
        <FormError message={form.formState.errors.documentId?.message} />
      </div>

      <div>
        <label htmlFor="status" className="text-sm font-medium text-slate-700">Status</label>
        <ControlledSearchableSelect
          control={form.control}
          name="status"
          id="status"
          options={[
            { value: 'approved', label: 'Approved' },
            { value: 'denied', label: 'Denied' },
            { value: 'pending', label: 'Pending' },
          ]}
          searchPlaceholder="Search status"
        />
        <FormError message={form.formState.errors.status?.message} />
      </div>

      <div>
        <label htmlFor="note" className="text-sm font-medium text-slate-700">Admin note (audit only)</label>
        <textarea
          id="note"
          rows={3}
          className="field-textarea"
          placeholder="Optional rationale for the status decision"
          {...form.register('note')}
        />
        <FormError message={form.formState.errors.note?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Saving...' : 'Update Status'}
      </Button>
    </form>
  )
}

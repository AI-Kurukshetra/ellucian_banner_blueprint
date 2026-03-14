'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FormError } from '@/components/ui/form-error'
import { uploadDocument } from '@/lib/actions/documents'
import { uploadDocumentSchema } from '@/lib/validations/document'

export function DocumentUploadForm() {
  const form = useForm({
    resolver: zodResolver(uploadDocumentSchema),
    defaultValues: {
      documentType: '',
      fileUrl: '',
    },
  })

  async function onSubmit(values) {
    const result = await uploadDocument(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not upload document')
      return
    }

    toast.success('Document submitted for review')
    form.reset({ documentType: '', fileUrl: '' })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Upload Document</h3>

      <div>
        <label htmlFor="documentType" className="text-sm font-medium text-slate-700">
          Document type
        </label>
        <Input
          id="documentType"
          className="mt-1"
          placeholder="Official Transcript"
          {...form.register('documentType')}
        />
        <FormError message={form.formState.errors.documentType?.message} />
      </div>

      <div>
        <label htmlFor="fileUrl" className="text-sm font-medium text-slate-700">
          File URL
        </label>
        <Input
          id="fileUrl"
          className="mt-1"
          placeholder="https://example.com/my-document.pdf"
          {...form.register('fileUrl')}
        />
        <FormError message={form.formState.errors.fileUrl?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Submitting...' : 'Submit Document'}
      </Button>
    </form>
  )
}

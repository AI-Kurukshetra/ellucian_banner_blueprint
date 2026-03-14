'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { FormError } from '@/components/ui/form-error'
import { updateFinancialAidStatus } from '@/lib/actions/financial-aid'
import { financialAidStatusSchema } from '@/lib/validations/financial-aid'

export function FinancialAidStatusForm({ aid }) {
  const form = useForm({
    resolver: zodResolver(financialAidStatusSchema),
    defaultValues: {
      aidId: aid?.[0]?.id || '',
      status: 'approved',
      note: '',
    },
  })

  async function onSubmit(values) {
    const result = await updateFinancialAidStatus(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not update financial aid')
      return
    }

    toast.success('Financial aid status updated')
    form.reset({
      aidId: aid?.[0]?.id || '',
      status: 'approved',
      note: '',
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Update Financial Aid</h3>

      <div>
        <label htmlFor="aidId" className="text-sm font-medium text-slate-700">Aid record</label>
        <ControlledSearchableSelect
          control={form.control}
          name="aidId"
          id="aidId"
          options={(aid || []).map((item) => ({
            value: item.id,
            label: `${item.student_name || item.student_id} · ${item.aid_type}`,
            keywords: `${item.student_name || ''} ${item.student_id || ''} ${item.aid_type || ''}`,
          }))}
          placeholder={aid?.length ? 'Select aid record' : 'No aid records found'}
          searchPlaceholder="Search student or aid type"
          disabled={!aid?.length}
        />
        <FormError message={form.formState.errors.aidId?.message} />
      </div>

      <div>
        <label htmlFor="status" className="text-sm font-medium text-slate-700">Status</label>
        <ControlledSearchableSelect
          control={form.control}
          name="status"
          id="status"
          options={[
            { value: 'pending', label: 'Pending' },
            { value: 'approved', label: 'Approved' },
            { value: 'disbursed', label: 'Disbursed' },
            { value: 'denied', label: 'Denied' },
            { value: 'cancelled', label: 'Cancelled' },
          ]}
          searchPlaceholder="Search aid status"
        />
        <FormError message={form.formState.errors.status?.message} />
      </div>

      <div>
        <label htmlFor="note" className="text-sm font-medium text-slate-700">Note (audit only)</label>
        <textarea id="note" rows={3} className="field-textarea" {...form.register('note')} />
        <FormError message={form.formState.errors.note?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Saving...' : 'Update Aid Status'}
      </Button>
    </form>
  )
}

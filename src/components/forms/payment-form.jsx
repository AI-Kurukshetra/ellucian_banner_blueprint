'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FormError } from '@/components/ui/form-error'
import { recordPayment } from '@/lib/actions/enrollments'
import { paymentSchema } from '@/lib/validations/enrollment'

export function PaymentForm() {
  const form = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      amount: '',
      method: 'card',
      reference: '',
    },
  })

  async function onSubmit(values) {
    const result = await recordPayment(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Payment failed')
      return
    }

    toast.success('Payment recorded')
    form.reset({ amount: '', method: 'card', reference: '' })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" noValidate>
      <h3 className="font-semibold text-slate-900">Quick Payment</h3>

      <div>
        <label htmlFor="amount" className="text-sm font-medium text-slate-700">
          Amount (USD)
        </label>
        <Input id="amount" type="number" min="1" step="0.01" {...form.register('amount')} className="mt-1" />
        <FormError message={form.formState.errors.amount?.message} />
      </div>

      <div>
        <label htmlFor="method" className="text-sm font-medium text-slate-700">
          Method
        </label>
        <select
          id="method"
          {...form.register('method')}
          className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
        >
          <option value="card">Card</option>
          <option value="bank_transfer">Bank Transfer</option>
          <option value="cash">Cash</option>
        </select>
        <FormError message={form.formState.errors.method?.message} />
      </div>

      <div>
        <label htmlFor="reference" className="text-sm font-medium text-slate-700">
          Reference
        </label>
        <Input id="reference" {...form.register('reference')} className="mt-1" placeholder="TXN-ABC123" />
        <FormError message={form.formState.errors.reference?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Processing...' : 'Record Payment'}
      </Button>
    </form>
  )
}

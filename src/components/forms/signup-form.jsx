'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { Input } from '@/components/ui/input'
import { FormError } from '@/components/ui/form-error'
import { signupWithEmail } from '@/lib/actions/auth'
import { signupSchema } from '@/lib/validations/auth'
import { roleHomePath } from '@/lib/roles'

export function SignupForm() {
  const router = useRouter()

  const form = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      email: '',
      role: 'student',
      password: '',
      confirmPassword: '',
    },
  })
  async function onSubmit(values) {
    const result = await signupWithEmail(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Signup failed')
      return
    }

    toast.success(result?.message || 'Account created')
    router.push(roleHomePath(result.role || values.role))
    router.refresh()
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <label htmlFor="fullName" className="text-sm font-medium text-slate-700">
          Full name
        </label>
        <Input id="fullName" autoComplete="name" {...form.register('fullName')} className="mt-1" />
        <FormError message={form.formState.errors.fullName?.message} />
      </div>

      <div>
        <label htmlFor="signup-email" className="text-sm font-medium text-slate-700">
          Email
        </label>
        <Input id="signup-email" type="email" autoComplete="email" {...form.register('email')} className="mt-1" />
        <FormError message={form.formState.errors.email?.message} />
      </div>

      <div>
        <label htmlFor="role" className="text-sm font-medium text-slate-700">
          Role
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="role"
          id="role"
          options={[
            { value: 'student', label: 'Student' },
            { value: 'faculty', label: 'Faculty' },
            { value: 'admin', label: 'Admin' },
          ]}
          searchPlaceholder="Search role"
        />
        <FormError message={form.formState.errors.role?.message} />
      </div>

      <div>
        <label htmlFor="signup-password" className="text-sm font-medium text-slate-700">
          Password
        </label>
        <Input
          id="signup-password"
          type="password"
          autoComplete="new-password"
          {...form.register('password')}
          className="mt-1"
        />
        <FormError message={form.formState.errors.password?.message} />
      </div>

      <div>
        <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700">
          Confirm password
        </label>
        <Input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          {...form.register('confirmPassword')}
          className="mt-1"
        />
        <FormError message={form.formState.errors.confirmPassword?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Creating account...' : 'Create account'}
      </Button>
    </form>
  )
}

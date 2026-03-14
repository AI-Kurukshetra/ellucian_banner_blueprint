import Link from 'next/link'
import { SignupForm } from '@/components/forms/signup-form'

export const metadata = {
  title: 'Signup | NextGen Campus Hub',
}

export default function SignupPage() {
  return (
    <section>
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-slate-900">Create Account</h1>
      <p className="mt-2 text-sm text-slate-600">Set up student, faculty, or admin access.</p>

      <div className="mt-6">
        <SignupForm />
      </div>

      <p className="mt-4 text-sm text-slate-600">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-sky-700 hover:text-sky-800">
          Login
        </Link>
      </p>
    </section>
  )
}

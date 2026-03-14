import Link from 'next/link'
import { LoginForm } from '@/components/forms/login-form'

export const metadata = {
  title: 'Login | NextGen Campus Hub',
}

export default function LoginPage() {
  return (
    <section>
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-slate-900">Welcome Back</h1>
      <p className="mt-2 text-sm text-slate-600">Sign in with your institutional account.</p>

      <div className="mt-6">
        <LoginForm />
      </div>

      <p className="mt-4 text-sm text-slate-600">
        Need an account?{' '}
        <Link href="/signup" className="font-semibold text-sky-700 hover:text-sky-800">
          Create one
        </Link>
      </p>
    </section>
  )
}

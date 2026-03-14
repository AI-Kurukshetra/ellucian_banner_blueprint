import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getCurrentUserWithRole } from '@/lib/data'
import { roleHomePath } from '@/lib/roles'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const session = await getCurrentUserWithRole()

  if (session) {
    redirect(roleHomePath(session.role))
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-10 md:px-8">
      <section className="grid w-full gap-6 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-xl backdrop-blur md:grid-cols-[1.2fr_1fr] md:p-10">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
            <Sparkles className="size-3.5" />
            Banner Reimagined
          </p>

          <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight text-slate-900 md:text-5xl">
            NextGen Campus Hub
          </h1>

          <p className="mt-4 max-w-xl text-base text-slate-600 md:text-lg">
            A modern Student Information & Campus Management Platform for admissions, academics, grading, and finance operations.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 px-6">
              <Link href="/login">
                Login to portal
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 px-6">
              <Link href="/signup">Create account</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <article className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-slate-700">
              <GraduationCap className="size-4" />
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em]">Academic Operations</h2>
            </div>
            <p className="mt-2 text-sm text-slate-600">Registration, attendance, grading, and progress signals unified in one dashboard.</p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-slate-700">
              <ShieldCheck className="size-4" />
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em]">Role-secure Access</h2>
            </div>
            <p className="mt-2 text-sm text-slate-600">Supabase Auth, RLS-enabled data, and role-based routing for student, faculty, and admin.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

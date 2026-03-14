'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Wallet,
  ClipboardList,
  GraduationCap,
  ShieldCheck,
  FileText,
  CalendarDays,
  Workflow,
  CreditCard,
  ShieldAlert,
  Database,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn, roleLabel } from '@/lib/utils'
import { LogoutButton } from '@/components/layout/logout-button'

const navMap = {
  student: [
    { label: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
    { label: 'Courses', href: '/student/courses', icon: BookOpen },
    { label: 'Grades', href: '/student/grades', icon: BarChart3 },
    { label: 'Finance', href: '/student/finance', icon: Wallet },
    { label: 'Documents', href: '/student/documents', icon: FileText },
    { label: 'Planning', href: '/student/planning', icon: Workflow },
    { label: 'Calendar', href: '/student/calendar', icon: CalendarDays },
  ],
  faculty: [
    { label: 'Dashboard', href: '/faculty/dashboard', icon: LayoutDashboard },
    { label: 'Grades', href: '/faculty/grades', icon: GraduationCap },
    { label: 'Attendance', href: '/faculty/attendance', icon: ClipboardList },
  ],
  admin: [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Reports', href: '/admin/reports', icon: BarChart3 },
    { label: 'Courses', href: '/admin/courses', icon: BookOpen },
    { label: 'Smart Scheduling', href: '/admin/scheduling', icon: CalendarDays },
    { label: 'Students', href: '/admin/students', icon: ShieldCheck },
    { label: 'Documents', href: '/admin/documents', icon: FileText },
    { label: 'Waitlist', href: '/admin/waitlist', icon: Workflow },
    { label: 'Transfer Credits', href: '/admin/transfer-credits', icon: GraduationCap },
    { label: 'Financial Aid', href: '/admin/financial-aid', icon: CreditCard },
    { label: 'Calendar', href: '/admin/calendar', icon: CalendarDays },
    { label: 'Compliance', href: '/admin/compliance', icon: ShieldAlert },
    { label: 'Data Tools', href: '/admin/data-tools', icon: Database },
  ],
}

function NavLinks({ role, closeMobile }) {
  const pathname = usePathname()

  return (
    <nav className="space-y-2">
      {(navMap[role] || navMap.student).map((item) => {
        const active = pathname.startsWith(item.href)
        const Icon = item.icon

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-xl border px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'border-sky-400/40 bg-sky-500/20 text-sky-100'
                : 'border-white/10 text-slate-300 hover:border-white/30 hover:bg-white/10 hover:text-white',
            )}
            onClick={closeMobile}
          >
            <Icon className="size-4" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function DashboardShell({ role, fullName, children }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-slate-800 bg-slate-950 px-5 py-6 text-slate-100 md:flex md:flex-col">
          <Link href={navMap[role]?.[0]?.href || '/student/dashboard'} className="mb-8 block">
            <p className="font-[family-name:var(--font-display)] text-2xl leading-none text-white">NextGen Campus Hub</p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">Campus Intelligence Suite</p>
          </Link>

          <NavLinks role={role} />

          <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Signed in as</p>
            <p className="mt-1 text-sm font-semibold text-white">{fullName}</p>
            <p className="text-xs text-slate-300">{roleLabel(role)}</p>
            <LogoutButton className="mt-4 w-full justify-start border border-white/20 text-slate-100 hover:bg-white/10" />
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur md:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="md:hidden"
                  onClick={() => setOpen(true)}
                >
                  <Menu className="size-4" />
                  Menu
                </Button>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{roleLabel(role)} workspace</p>
                  <h1 className="font-[family-name:var(--font-display)] text-xl text-slate-900">Operational Dashboard</h1>
                </div>
              </div>
              <LogoutButton className="hidden border border-slate-300 text-slate-700 hover:bg-slate-50 md:flex" />
            </div>
          </header>

          <main className="relative flex-1 px-4 py-5 md:px-8 md:py-8">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(circle_at_top_right,_rgba(14,165,233,0.12),_transparent_55%)]" />
            {children}
          </main>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-slate-950/55"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute left-0 top-0 h-full w-72 border-r border-slate-800 bg-slate-950 px-5 py-6 text-slate-100 shadow-2xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl text-white">NextGen</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Campus Hub</p>
              </div>
              <Button type="button" variant="ghost" className="text-slate-200" onClick={() => setOpen(false)}>
                <X className="size-4" />
              </Button>
            </div>

            <NavLinks role={role} closeMobile={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </div>
  )
}

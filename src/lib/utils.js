import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format } from 'date-fns'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(date) {
  if (!date) return '—'
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return '—'
  return format(parsed, 'MMM d, yyyy')
}

export function truncate(str, length) {
  if (!str) return ''
  return str.length > length ? `${str.substring(0, length)}...` : str
}

export function getStatusTone(status) {
  if (!status) return 'bg-slate-100 text-slate-700 border-slate-200'

  const normalized = status.toLowerCase()
  if (
    normalized === 'enrolled' ||
    normalized === 'paid' ||
    normalized === 'present' ||
    normalized === 'on-track' ||
    normalized === 'approved' ||
    normalized === 'disbursed' ||
    normalized === 'completed' ||
    normalized === 'applied' ||
    normalized === 'conflict-resolution'
  ) {
    return 'bg-emerald-100 text-emerald-800 border-emerald-200'
  }

  if (
    normalized === 'waitlisted' ||
    normalized === 'late' ||
    normalized === 'pending' ||
    normalized === 'registration' ||
    normalized === 'academic' ||
    normalized === 'financial' ||
    normalized === 'all' ||
    normalized === 'students' ||
    normalized === 'faculty' ||
    normalized === 'staff' ||
    normalized === 'capacity-expansion' ||
    normalized === 'utilization-improvement'
  ) {
    return 'bg-amber-100 text-amber-800 border-amber-200'
  }

  if (
    normalized === 'dropped' ||
    normalized === 'at-risk' ||
    normalized === 'critical' ||
    normalized === 'absent' ||
    normalized === 'overdue' ||
    normalized === 'denied' ||
    normalized === 'cancelled'
  ) {
    return 'bg-rose-100 text-rose-800 border-rose-200'
  }

  return 'bg-slate-100 text-slate-700 border-slate-200'
}

export function roleLabel(role) {
  if (role === 'faculty') return 'Faculty'
  if (role === 'admin') return 'Admin'
  return 'Student'
}

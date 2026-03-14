import { DashboardShell } from '@/components/layout/dashboard-shell'
import { requireAuthenticatedUser } from '@/lib/data'

export const dynamic = 'force-dynamic'

export default async function DashboardLayout({ children }) {
  const session = await requireAuthenticatedUser()

  return (
    <DashboardShell role={session.role} fullName={session.fullName}>
      {children}
    </DashboardShell>
  )
}

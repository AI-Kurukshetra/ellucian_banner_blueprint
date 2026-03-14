import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/layout/status-badge'
import { getFacultyDashboardData, requireAuthenticatedUser } from '@/lib/data'

export default async function FacultyDashboardPage() {
  await requireAuthenticatedUser()
  const data = await getFacultyDashboardData()

  const absentCount = data.attendance.filter((item) => item.status === 'absent').length

  return (
    <section className="space-y-4">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-slate-900">
          {data.faculty.first_name} {data.faculty.last_name}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{data.faculty.department} · {data.faculty.title}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">Sections Assigned</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-[family-name:var(--font-display)] text-3xl text-slate-900">{data.sections.length}</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">Attendance Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-[family-name:var(--font-display)] text-3xl text-slate-900">{data.attendance.length}</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">Absent Today</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-[family-name:var(--font-display)] text-3xl text-rose-700">{absentCount}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Recent Attendance Signals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.attendance.length ? (
            data.attendance.slice(0, 8).map((entry) => (
              <article key={entry.id} className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
                <div>
                  <p className="font-medium text-slate-900">{entry.student_name}</p>
                  <p className="text-xs text-slate-500">{entry.session_date}</p>
                </div>
                <StatusBadge status={entry.status} />
              </article>
            ))
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No attendance signals yet.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

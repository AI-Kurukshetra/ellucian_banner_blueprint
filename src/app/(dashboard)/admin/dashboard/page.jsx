import { EnrollmentTrendChart } from '@/components/admin/enrollment-trend-chart'
import { StatusBadge } from '@/components/layout/status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getAdminDashboardData, requireAuthenticatedUser } from '@/lib/data'

function StatCard({ label, value }) {
  return (
    <Card className="border-slate-200 bg-white shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-[family-name:var(--font-display)] text-3xl text-slate-900">{value}</p>
      </CardContent>
    </Card>
  )
}

export default async function AdminDashboardPage() {
  await requireAuthenticatedUser()
  const data = await getAdminDashboardData()

  return (
    <section className="space-y-4">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total Students" value={data.stats.totalStudents} />
        <StatCard label="At-Risk Students" value={data.stats.atRiskStudents} />
        <StatCard label="Courses" value={data.stats.totalCourses} />
        <StatCard label="Active Faculty" value={data.stats.activeFaculty} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <EnrollmentTrendChart data={data.trend} />

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Intervention Watchlist</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.students.filter((item) => Number(item.gpa) < 2.5).slice(0, 8).map((student) => (
              <article key={student.id} className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
                <div>
                  <p className="font-medium text-slate-900">
                    {student.first_name} {student.last_name}
                  </p>
                  <p className="text-xs text-slate-500">GPA: {Number(student.gpa || 0).toFixed(2)}</p>
                </div>
                <StatusBadge status={student.risk_level || 'at-risk'} />
              </article>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

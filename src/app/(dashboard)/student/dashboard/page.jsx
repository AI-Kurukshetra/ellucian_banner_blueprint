import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AiAdvisorCard } from '@/components/student/ai-advisor-card'
import { StatusBadge } from '@/components/layout/status-badge'
import { requireAuthenticatedUser, getStudentDashboardData } from '@/lib/data'

function MetricCard({ label, value, accent }) {
  return (
    <Card className="border-slate-200 bg-white shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className={`font-[family-name:var(--font-display)] text-3xl ${accent}`}>{value}</p>
      </CardContent>
    </Card>
  )
}

export default async function StudentDashboardPage() {
  const session = await requireAuthenticatedUser()
  const data = await getStudentDashboardData(session.user.id)

  const activeEnrollments = data.enrollments.filter((item) => item.status === 'enrolled').length
  const waitlisted = data.enrollments.filter((item) => item.status === 'waitlisted').length

  return (
    <section className="space-y-5">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-slate-900">
          {data.student.first_name} {data.student.last_name}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{data.student.program}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Current GPA" value={Number(data.student.gpa || 0).toFixed(2)} accent="text-slate-900" />
        <MetricCard label="Enrolled Courses" value={activeEnrollments} accent="text-emerald-700" />
        <MetricCard label="Waitlisted" value={waitlisted} accent="text-amber-700" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Current Enrollment Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.enrollments.length ? (
              data.enrollments.map((enrollment) => (
                <article key={enrollment.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-2">
                  <div>
                    <p className="font-semibold text-slate-900">{enrollment.course_code}</p>
                    <p className="text-sm text-slate-600">{enrollment.course_title}</p>
                  </div>
                  <StatusBadge status={enrollment.status} />
                </article>
              ))
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No active enrollment records.</p>
            )}
          </CardContent>
        </Card>

        <AiAdvisorCard insights={data.insights} />
      </div>
    </section>
  )
}

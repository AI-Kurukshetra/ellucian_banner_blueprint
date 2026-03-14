import { ReportsCharts } from '@/components/admin/reports-charts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getAdminReportsData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

function MetricCard({ label, value, accent = 'text-slate-900' }) {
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

export default async function AdminReportsPage() {
  await requireAuthenticatedUser()
  const data = await getAdminReportsData()

  return (
    <section className="space-y-4">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-slate-900">Reporting & Analytics Dashboard</h2>
        <p className="mt-1 text-sm text-slate-600">
          Enrollment reports, academic performance analytics, and compliance reporting in one operational view.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Enrollment Records" value={data.summary.totalEnrollmentRecords} />
        <MetricCard label="Enrollment Conversion" value={`${data.summary.enrollmentConversionRate}%`} accent="text-sky-700" />
        <MetricCard label="Mean Grade Points" value={data.summary.meanGradePoints.toFixed(2)} accent="text-emerald-700" />
        <MetricCard label="Average GPA" value={data.summary.averageGpa.toFixed(2)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="At-Risk Students" value={data.summary.atRiskStudents} accent="text-rose-700" />
        <MetricCard label="At-Risk Rate" value={`${data.summary.atRiskRate}%`} accent="text-amber-700" />
        <MetricCard label="Compliance Events" value={data.summary.totalComplianceEvents} />
        <MetricCard label="Events (30 Days)" value={data.summary.recentComplianceEvents} accent="text-indigo-700" />
      </div>

      <ReportsCharts
        enrollment={data.enrollment}
        academic={data.academic}
        compliance={data.compliance}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>High-Risk Courses (Low-Grade Concentration)</CardTitle>
          </CardHeader>
          <CardContent>
            {data.academic.highRiskCourses.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Low Grades (D/F/C-)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.academic.highRiskCourses.map((course) => (
                    <TableRow key={course.course_code}>
                      <TableCell>{course.course_code}</TableCell>
                      <TableCell>{course.low_grade_count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No high-risk course signals yet.</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Latest Compliance Events</CardTitle>
          </CardHeader>
          <CardContent>
            {data.compliance.latestEvents.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Entity</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.compliance.latestEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell>{formatDate(event.created_at)}</TableCell>
                      <TableCell>{event.entity_name || 'unknown'}</TableCell>
                      <TableCell>{event.action || 'unknown'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No compliance events available.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

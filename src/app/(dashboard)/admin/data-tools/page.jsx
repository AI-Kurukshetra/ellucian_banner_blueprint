import { CalendarImportForm } from '@/components/forms/calendar-event-form'
import { DataExportForm } from '@/components/forms/data-export-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getAdminDataToolsData, requireAuthenticatedUser } from '@/lib/data'

function MetricCard({ label, value }) {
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

export default async function AdminDataToolsPage() {
  await requireAuthenticatedUser()
  const data = await getAdminDataToolsData()

  return (
    <section className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Students" value={data.counts.students} />
        <MetricCard label="Enrollments" value={data.counts.enrollments} />
        <MetricCard label="Transfer Credits" value={data.counts.transferCredits} />
        <MetricCard label="Calendar Events" value={data.counts.calendarEvents} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DataExportForm />
        <CalendarImportForm />
      </div>

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>API Gateway Quick Access</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-600">
          <p>Use authenticated endpoints for integration and export workflows:</p>
          <p className="font-mono text-xs">/api/students • /api/courses • /api/enrollments • /api/grades • /api/transcripts</p>
          <p className="font-mono text-xs">/api/payments • /api/financial-aid • /api/documents • /api/communications • /api/reports</p>
          <p className="font-mono text-xs">/api/reports?type=scheduling • /api/admin/export?entity=calendar_events</p>
          <p className="font-mono text-xs">/api/admin/export?entity=students • /api/admin/audit</p>
        </CardContent>
      </Card>
    </section>
  )
}

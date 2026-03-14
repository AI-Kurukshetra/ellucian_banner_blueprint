import { SchedulingOptimizationForm } from '@/components/forms/scheduling-optimization-form'
import { StatusBadge } from '@/components/layout/status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getAdminSmartSchedulingData, requireAuthenticatedUser } from '@/lib/data'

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

export default async function AdminSchedulingPage() {
  await requireAuthenticatedUser()
  const data = await getAdminSmartSchedulingData()

  return (
    <section className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <MetricCard label="Sections" value={data.metrics.totalSections} />
        <MetricCard label="Avg Utilization" value={`${data.metrics.averageUtilization}%`} accent="text-sky-700" />
        <MetricCard label="Room Conflicts" value={data.metrics.roomConflicts} accent="text-rose-700" />
        <MetricCard label="Under-utilized" value={data.metrics.underUtilizedSections} accent="text-amber-700" />
        <MetricCard label="Waitlist Pressure" value={data.metrics.waitlistPressureSections} accent="text-amber-700" />
        <MetricCard label="AI Moves" value={data.metrics.recommendedMoves} accent="text-emerald-700" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
        <SchedulingOptimizationForm recommendations={data.recommendations} />

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Recommended Smart Scheduling Moves</CardTitle>
          </CardHeader>
          <CardContent>
            {data.recommendations.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Section</TableHead>
                    <TableHead>Current Room</TableHead>
                    <TableHead>Suggested Room</TableHead>
                    <TableHead>Utilization</TableHead>
                    <TableHead>Impact</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.recommendations.map((recommendation) => (
                    <TableRow key={recommendation.id}>
                      <TableCell>
                        <p className="font-medium text-slate-900">{recommendation.section_label}</p>
                        <p className="text-xs text-slate-500">{recommendation.reason}</p>
                        <StatusBadge status={recommendation.type} className="mt-2" />
                      </TableCell>
                      <TableCell>{recommendation.current_room_label || 'Unassigned'}</TableCell>
                      <TableCell>{recommendation.suggested_room_label || '—'}</TableCell>
                      <TableCell>
                        {Number(recommendation.current_utilization || 0).toFixed(1)}% → {Number(recommendation.suggested_utilization || 0).toFixed(1)}%
                      </TableCell>
                      <TableCell>{recommendation.impact_score}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
                No optimization moves generated from current schedule constraints.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Room Utilization Snapshot</CardTitle>
        </CardHeader>
        <CardContent>
          {data.sections.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Section</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Demand</TableHead>
                  <TableHead>Utilization</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.sections.map((section) => (
                  <TableRow key={section.id}>
                    <TableCell>
                      <p className="font-medium">{section.course_code}</p>
                      <p className="text-xs text-slate-500">{section.course_title}</p>
                    </TableCell>
                    <TableCell>{section.schedule || '—'}</TableCell>
                    <TableCell>{section.room_label}</TableCell>
                    <TableCell>
                      <p>{section.enrolled} enrolled</p>
                      <p className="text-xs text-slate-500">{section.waitlisted} waitlisted</p>
                    </TableCell>
                    <TableCell>{Number(section.utilization || 0).toFixed(1)}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No sections available for scheduling analysis.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

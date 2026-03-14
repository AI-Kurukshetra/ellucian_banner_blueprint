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
import { getStudentPlanningData, requireAuthenticatedUser } from '@/lib/data'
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

export default async function StudentPlanningPage() {
  const session = await requireAuthenticatedUser()
  const data = await getStudentPlanningData(session.user.id)

  const completionRatio = data.totalRequirements
    ? Math.round((data.completedRequirements / data.totalRequirements) * 100)
    : 0

  return (
    <section className="space-y-4">
      <div className="grid gap-4 md:grid-cols-5">
        <MetricCard label="Program" value={data.student.program || 'Undeclared'} />
        <MetricCard label="Req. Completed" value={`${data.completedRequirements}/${data.totalRequirements}`} accent="text-emerald-700" />
        <MetricCard label="Remaining" value={data.remainingRequirements} accent="text-amber-700" />
        <MetricCard label="Progress" value={`${completionRatio}%`} accent="text-sky-700" />
        <MetricCard label="Current GPA" value={Number(data.student.gpa || 0).toFixed(2)} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Degree Audit</CardTitle>
          </CardHeader>
          <CardContent>
            {data.requirements.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Minimum Grade</TableHead>
                    <TableHead>Achieved</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.requirements.map((requirement) => (
                    <TableRow key={requirement.id}>
                      <TableCell>
                        <p className="font-medium">{requirement.course_code}</p>
                        <p className="text-xs text-slate-500">{requirement.course_title}</p>
                      </TableCell>
                      <TableCell>{requirement.min_grade || 'C'}</TableCell>
                      <TableCell>{requirement.completed_with || '—'}</TableCell>
                      <TableCell>
                        <StatusBadge status={requirement.completed ? 'completed' : 'pending'} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No degree requirements found.</p>
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Graduation Planning</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <article className="rounded-xl border border-slate-200 px-3 py-2">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Projected Graduation Term</p>
                <p className="font-semibold text-slate-900">{data.projectedGraduationTerm}</p>
              </article>
              <article className="rounded-xl border border-slate-200 px-3 py-2">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Terms Needed</p>
                <p className="font-semibold text-slate-900">{data.termsNeeded}</p>
              </article>
              <article className="rounded-xl border border-slate-200 px-3 py-2">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Outstanding Requirements</p>
                <p className="font-semibold text-slate-900">{data.remainingRequirements}</p>
              </article>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Transcript Milestones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {data.transcripts.length ? (
                data.transcripts.map((transcript) => (
                  <article key={transcript.id} className="rounded-xl border border-slate-200 px-3 py-2">
                    <p className="font-medium text-slate-900">{transcript.term_name}</p>
                    <p className="text-xs text-slate-500">Credits Earned: {transcript.credits_earned || 0}</p>
                    <p className="text-xs text-slate-500">Term GPA: {Number(transcript.gpa_earned || 0).toFixed(2)}</p>
                    {transcript.honors ? <p className="mt-1 text-xs font-medium text-emerald-700">{transcript.honors}</p> : null}
                    {transcript.created_at ? <p className="mt-2 text-xs text-slate-500">Updated {formatDate(transcript.created_at)}</p> : null}
                  </article>
                ))
              ) : (
                <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">Transcript data unavailable.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Automated Graduation Roadmap</CardTitle>
        </CardHeader>
        <CardContent>
          {data.roadmap?.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Planned Term</TableHead>
                  <TableHead>Course Load</TableHead>
                  <TableHead>Suggested Courses</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.roadmap.map((phase) => (
                  <TableRow key={phase.term_name}>
                    <TableCell className="font-medium">{phase.term_name}</TableCell>
                    <TableCell>{phase.course_count}</TableCell>
                    <TableCell>
                      {phase.courses.map((course) => `${course.course_code} (${course.min_grade})`).join(', ')}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">
              All tracked requirements are complete. You are on track for graduation.
            </p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

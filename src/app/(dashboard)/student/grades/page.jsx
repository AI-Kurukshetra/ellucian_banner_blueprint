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
import { getStudentGradesData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export default async function StudentGradesPage() {
  const session = await requireAuthenticatedUser()
  const data = await getStudentGradesData(session.user.id)

  return (
    <section className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">Overall GPA</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-[family-name:var(--font-display)] text-3xl text-slate-900">{Number(data.student.gpa || 0).toFixed(2)}</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">Academic Risk</CardTitle>
          </CardHeader>
          <CardContent>
            <StatusBadge status={data.student.risk_level || 'on-track'} />
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">Graded Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-[family-name:var(--font-display)] text-3xl text-slate-900">{data.grades.length}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Latest Grades</CardTitle>
        </CardHeader>
        <CardContent>
          {data.grades.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Points</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.grades.map((grade) => (
                  <TableRow key={grade.id}>
                    <TableCell>
                      <p className="font-medium">{grade.course_code}</p>
                      <p className="text-xs text-slate-500">{grade.course_title}</p>
                    </TableCell>
                    <TableCell>{grade.letter_grade}</TableCell>
                    <TableCell>{Number(grade.grade_points || 0).toFixed(1)}</TableCell>
                    <TableCell>{formatDate(grade.graded_at)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No grade records yet.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

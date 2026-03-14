import { GradeEntryForm } from '@/components/forms/grade-entry-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getFacultyGradesData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export default async function FacultyGradesPage() {
  await requireAuthenticatedUser()
  const data = await getFacultyGradesData()

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <GradeEntryForm sections={data.sections} students={data.students} />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Recent Grade Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          {data.grades.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Grade</TableHead>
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
                    <TableCell>{grade.student_id}</TableCell>
                    <TableCell>{grade.letter_grade}</TableCell>
                    <TableCell>{formatDate(grade.graded_at)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No grade submissions yet.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

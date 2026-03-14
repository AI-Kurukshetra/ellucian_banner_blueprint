import { EnrollmentForm } from '@/components/forms/enrollment-form'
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
import { getStudentCoursesData, requireAuthenticatedUser } from '@/lib/data'

export default async function StudentCoursesPage() {
  const session = await requireAuthenticatedUser()
  const data = await getStudentCoursesData(session.user.id)

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <EnrollmentForm sections={data.sections} />

      <div className="space-y-4">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Available Sections</CardTitle>
          </CardHeader>
          <CardContent>
            {data.sections.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Schedule</TableHead>
                    <TableHead>Seats</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.sections.map((section) => (
                    <TableRow key={section.id}>
                      <TableCell>
                        <p className="font-semibold">{section.course_code}</p>
                        <p className="text-xs text-slate-500">{section.course_title}</p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm">{section.schedule}</p>
                        <p className="text-xs text-slate-500">{section.mode}</p>
                      </TableCell>
                      <TableCell>{section.seats_available}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No sections available right now.</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>My Enrollment Requests</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.enrollments.length ? (
              data.enrollments.map((enrollment) => (
                <article key={enrollment.id} className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
                  <div>
                    <p className="font-semibold text-slate-900">{enrollment.course_code}</p>
                    <p className="text-xs text-slate-500">{enrollment.term_name}</p>
                  </div>
                  <StatusBadge status={enrollment.status} />
                </article>
              ))
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No enrollment requests yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

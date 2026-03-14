import { AttendanceForm } from '@/components/forms/attendance-form'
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
import { getFacultyAttendanceData, requireAuthenticatedUser } from '@/lib/data'

export default async function FacultyAttendancePage() {
  await requireAuthenticatedUser()
  const data = await getFacultyAttendanceData()

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <AttendanceForm sections={data.sections} students={data.students} />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Attendance Log</CardTitle>
        </CardHeader>
        <CardContent>
          {data.attendance.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Section</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.attendance.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>{entry.student_name}</TableCell>
                    <TableCell>{entry.section_id}</TableCell>
                    <TableCell>{entry.session_date}</TableCell>
                    <TableCell>
                      <StatusBadge status={entry.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No attendance logs yet.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

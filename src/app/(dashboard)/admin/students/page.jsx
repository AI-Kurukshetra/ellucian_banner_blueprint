import { StudentRiskForm } from '@/components/forms/student-risk-form'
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
import { getAdminStudentsData, requireAuthenticatedUser } from '@/lib/data'

export default async function AdminStudentsPage() {
  await requireAuthenticatedUser()
  const data = await getAdminStudentsData()

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <StudentRiskForm students={data.atRisk.length ? data.atRisk : data.students} />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Student Performance Radar</CardTitle>
        </CardHeader>
        <CardContent>
          {data.students.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>GPA</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <p className="font-medium">
                        {student.first_name} {student.last_name}
                      </p>
                      <p className="text-xs text-slate-500">{student.email}</p>
                    </TableCell>
                    <TableCell>{student.program || '—'}</TableCell>
                    <TableCell>{Number(student.gpa || 0).toFixed(2)}</TableCell>
                    <TableCell>
                      <StatusBadge status={student.risk_level || 'on-track'} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No student records found.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

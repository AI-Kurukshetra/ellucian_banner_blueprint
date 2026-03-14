import { WaitlistProcessForm } from '@/components/forms/waitlist-process-form'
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
import { getAdminWaitlistData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export default async function AdminWaitlistPage() {
  await requireAuthenticatedUser()
  const data = await getAdminWaitlistData()

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <WaitlistProcessForm waitlisted={data.waitlisted} />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Waitlist Queue</CardTitle>
        </CardHeader>
        <CardContent>
          {data.waitlisted.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Seats</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Requested</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.waitlisted.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.student_name || item.student_id}</TableCell>
                    <TableCell>
                      <p className="font-medium">{item.course_code}</p>
                      <p className="text-xs text-slate-500">Section {item.section_code || '—'}</p>
                    </TableCell>
                    <TableCell>{item.seats_available ?? 0}</TableCell>
                    <TableCell>
                      <StatusBadge status={item.status} />
                    </TableCell>
                    <TableCell>{formatDate(item.enrolled_at)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No waitlist records pending.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

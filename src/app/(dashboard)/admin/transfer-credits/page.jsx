import { TransferCreditForm } from '@/components/forms/transfer-credit-form'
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
import { getAdminTransferCreditData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export default async function AdminTransferCreditsPage() {
  await requireAuthenticatedUser()
  const data = await getAdminTransferCreditData()

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <TransferCreditForm credits={data.credits} />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Transfer Credit Evaluations</CardTitle>
        </CardHeader>
        <CardContent>
          {data.credits.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Source Course</TableHead>
                  <TableHead>Mapped Course</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.credits.map((credit) => (
                  <TableRow key={credit.id}>
                    <TableCell>
                      <p className="font-medium">{credit.student_name || credit.student_id}</p>
                      <p className="text-xs text-slate-500">{credit.source_institution}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium">{credit.source_course_code}</p>
                      <p className="text-xs text-slate-500">{credit.source_course_title}</p>
                    </TableCell>
                    <TableCell>{credit.mapped_course_code || '—'}</TableCell>
                    <TableCell>
                      {Number(credit.credits_attempted || 0).toFixed(1)} attempted / {Number(credit.credits_accepted || 0).toFixed(1)} accepted
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <StatusBadge status={credit.status} />
                        {credit.evaluated_at ? <p className="text-xs text-slate-500">{formatDate(credit.evaluated_at)}</p> : null}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No transfer credit records found.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

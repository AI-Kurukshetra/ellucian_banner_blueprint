import { FinancialAidStatusForm } from '@/components/forms/financial-aid-status-form'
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
import { getAdminFinancialAidData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export default async function AdminFinancialAidPage() {
  await requireAuthenticatedUser()
  const data = await getAdminFinancialAidData()

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <FinancialAidStatusForm aid={data.aid} />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Financial Aid Processing</CardTitle>
        </CardHeader>
        <CardContent>
          {data.aid.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Aid Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Awarded</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.aid.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.student_name || item.student_id}</TableCell>
                    <TableCell>{item.aid_type}</TableCell>
                    <TableCell>${Number(item.amount || 0).toFixed(2)}</TableCell>
                    <TableCell>
                      <StatusBadge status={item.status} />
                    </TableCell>
                    <TableCell>{formatDate(item.awarded_on)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No financial aid records available.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

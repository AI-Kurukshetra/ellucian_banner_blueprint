import { PaymentForm } from '@/components/forms/payment-form'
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
import { getStudentFinanceData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export default async function StudentFinancePage() {
  const session = await requireAuthenticatedUser()
  const data = await getStudentFinanceData(session.user.id)

  const dueTotal = data.payments
    .filter((item) => item.status === 'pending' || item.status === 'overdue')
    .reduce((total, item) => total + Number(item.amount || 0), 0)

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <div className="space-y-4">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">Outstanding Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-[family-name:var(--font-display)] text-3xl text-rose-700">${dueTotal.toFixed(2)}</p>
          </CardContent>
        </Card>

        <PaymentForm />
      </div>

      <div className="space-y-4">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Payment Ledger</CardTitle>
          </CardHeader>
          <CardContent>
            {data.payments.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>
                        <p className="font-medium">{payment.description}</p>
                        <p className="text-xs text-slate-500">{payment.reference}</p>
                      </TableCell>
                      <TableCell>${Number(payment.amount || 0).toFixed(2)}</TableCell>
                      <TableCell>
                        <StatusBadge status={payment.status} />
                      </TableCell>
                      <TableCell>{formatDate(payment.due_date)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No payment records.</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Financial Aid</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.aid.length ? (
              data.aid.map((aid) => (
                <article key={aid.id} className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
                  <div>
                    <p className="font-medium text-slate-900">{aid.aid_type}</p>
                    <p className="text-xs text-slate-500">Aid amount: ${Number(aid.amount || 0).toFixed(2)}</p>
                  </div>
                  <StatusBadge status={aid.status} />
                </article>
              ))
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No financial aid assigned.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

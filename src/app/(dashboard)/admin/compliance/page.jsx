import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getAdminComplianceData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

function SummaryCard({ label, value }) {
  return (
    <Card className="border-slate-200 bg-white shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-xs uppercase tracking-[0.14em] text-slate-500">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-[family-name:var(--font-display)] text-3xl text-slate-900">{value}</p>
      </CardContent>
    </Card>
  )
}

export default async function AdminCompliancePage() {
  await requireAuthenticatedUser()
  const data = await getAdminComplianceData()

  const entityCount = Object.keys(data.byEntity).length
  const actionCount = Object.keys(data.byAction).length

  return (
    <section className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard label="Audit Events" value={data.total} />
        <SummaryCard label="Entity Types" value={entityCount} />
        <SummaryCard label="Action Types" value={actionCount} />
      </div>

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Audit Trail & Compliance Log</CardTitle>
        </CardHeader>
        <CardContent>
          {data.logs.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Changed By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>{formatDate(log.created_at)}</TableCell>
                    <TableCell>{log.entity_name || 'unknown'}</TableCell>
                    <TableCell>{log.action || 'unknown'}</TableCell>
                    <TableCell>{log.changed_by || 'system'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No audit events available.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

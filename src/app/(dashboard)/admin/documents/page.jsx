import Link from 'next/link'
import { AdminDocumentReviewForm } from '@/components/forms/admin-document-review-form'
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
import { getAdminDocumentsData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export default async function AdminDocumentsPage() {
  await requireAuthenticatedUser()
  const data = await getAdminDocumentsData()

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <AdminDocumentReviewForm documents={data.documents} />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Submitted Documents</CardTitle>
        </CardHeader>
        <CardContent>
          {data.documents.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Document</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Uploaded</TableHead>
                  <TableHead>File</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.documents.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <p className="font-medium">{item.student_name || item.student_id}</p>
                      <p className="text-xs text-slate-500">{item.student_email || 'No email'}</p>
                      <p className="text-xs text-slate-500">{item.program || 'Program unavailable'}</p>
                    </TableCell>
                    <TableCell>{item.document_type}</TableCell>
                    <TableCell>
                      <StatusBadge status={item.status} />
                    </TableCell>
                    <TableCell>{formatDate(item.uploaded_at || item.created_at)}</TableCell>
                    <TableCell>
                      <Link
                        href={item.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-sky-700 hover:underline"
                      >
                        Open
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No document submissions found.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

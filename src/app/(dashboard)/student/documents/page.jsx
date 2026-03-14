import Link from 'next/link'
import { DocumentUploadForm } from '@/components/forms/document-upload-form'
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
import { getStudentDocumentsData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export default async function StudentDocumentsPage() {
  const session = await requireAuthenticatedUser()
  const data = await getStudentDocumentsData(session.user.id)

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <DocumentUploadForm />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Document Repository</CardTitle>
        </CardHeader>
        <CardContent>
          {data.documents.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Uploaded</TableHead>
                  <TableHead>Link</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.documents.map((document) => (
                  <TableRow key={document.id}>
                    <TableCell>{document.document_type}</TableCell>
                    <TableCell>
                      <StatusBadge status={document.status} />
                    </TableCell>
                    <TableCell>{formatDate(document.uploaded_at)}</TableCell>
                    <TableCell>
                      <Link
                        href={document.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-sky-700 hover:underline"
                      >
                        View
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No documents submitted yet.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

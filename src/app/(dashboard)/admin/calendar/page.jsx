import { CalendarEventForm } from '@/components/forms/calendar-event-form'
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
import { getAdminCalendarData, requireAuthenticatedUser } from '@/lib/data'
import { formatDate } from '@/lib/utils'

export default async function AdminCalendarPage() {
  await requireAuthenticatedUser()
  const data = await getAdminCalendarData()

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <CalendarEventForm terms={data.terms} />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Calendar Event Registry</CardTitle>
        </CardHeader>
        <CardContent>
          {data.events.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Audience</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.events.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      <p className="font-medium">{event.title}</p>
                      <p className="text-xs text-slate-500">{event.term_name || 'All Terms'}</p>
                      {event.description ? <p className="text-xs text-slate-500">{event.description}</p> : null}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={event.event_type} />
                    </TableCell>
                    <TableCell>
                      {formatDate(event.starts_on)}
                      {event.ends_on && event.ends_on !== event.starts_on ? ` - ${formatDate(event.ends_on)}` : ''}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={event.audience || 'all'} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No calendar events found.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

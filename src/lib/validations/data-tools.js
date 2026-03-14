import { z } from 'zod'

export const dataExportSchema = z.object({
  entity: z.enum(['students', 'courses', 'enrollments', 'grades', 'payments', 'financial_aid', 'transfer_credits', 'calendar_events']),
})

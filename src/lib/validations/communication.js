import { z } from 'zod'

export const communicationSchema = z.object({
  studentId: z.string().min(2, 'Student is required'),
  channel: z.enum(['email', 'sms', 'portal']),
  subject: z.string().min(4, 'Subject is required').max(120, 'Max 120 characters').trim(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(500, 'Max 500 characters').trim(),
})

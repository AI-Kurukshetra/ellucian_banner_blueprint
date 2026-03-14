import { z } from 'zod'

export const calendarEventSchema = z.object({
  termId: z.string().min(2, 'Select a term'),
  title: z.string().min(4, 'Title is required').max(120, 'Max 120 characters').trim(),
  eventType: z.enum(['registration', 'academic', 'financial', 'deadline', 'holiday', 'other']),
  startsOn: z.string().min(8, 'Start date is required'),
  endsOn: z.string().min(8, 'End date is required'),
  audience: z.enum(['all', 'students', 'faculty', 'staff']),
  description: z.string().max(400, 'Max 400 characters').optional(),
})

export const bulkCalendarImportSchema = z.object({
  eventsJson: z.string().min(2, 'Paste events JSON'),
})

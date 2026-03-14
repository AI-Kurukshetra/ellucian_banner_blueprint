import { z } from 'zod'

export const enrollmentSchema = z.object({
  sectionId: z.string().min(2, 'Select a section'),
  status: z.enum(['enrolled', 'waitlisted']),
  notes: z.string().max(250, 'Max 250 characters').optional(),
})

export const paymentSchema = z.object({
  amount: z.coerce.number().positive('Amount must be greater than 0').max(100000, 'Amount too large'),
  method: z.enum(['card', 'bank_transfer', 'cash']),
  reference: z.string().min(3, 'Reference is required').max(50, 'Max 50 characters').trim(),
})

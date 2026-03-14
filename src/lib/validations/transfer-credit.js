import { z } from 'zod'

export const transferCreditEvaluationSchema = z.object({
  transferCreditId: z.string().min(2, 'Transfer credit record is required'),
  status: z.enum(['approved', 'denied', 'applied']),
  creditsAccepted: z.coerce.number().min(0, 'Cannot be negative').max(10, 'Too large').optional(),
  mappedCourseCode: z.string().max(20, 'Max 20 characters').optional(),
  evaluatorNotes: z.string().max(400, 'Max 400 characters').optional(),
})

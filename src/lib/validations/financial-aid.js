import { z } from 'zod'

export const financialAidStatusSchema = z.object({
  aidId: z.string().min(2, 'Financial aid record is required'),
  status: z.enum(['pending', 'approved', 'disbursed', 'denied', 'cancelled']),
  note: z.string().max(240, 'Max 240 characters').optional(),
})

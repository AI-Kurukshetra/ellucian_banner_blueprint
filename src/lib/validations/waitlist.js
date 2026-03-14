import { z } from 'zod'

export const waitlistProcessSchema = z.object({
  enrollmentId: z.string().min(2, 'Waitlist enrollment is required'),
})

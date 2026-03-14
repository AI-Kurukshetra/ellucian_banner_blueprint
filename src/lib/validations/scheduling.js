import { z } from 'zod'

export const applySchedulingSuggestionSchema = z.object({
  sectionId: z.string().min(2, 'Section is required'),
  suggestedRoomId: z.string().min(2, 'Suggested room is required'),
  reason: z.string().max(240, 'Max 240 characters').optional(),
})

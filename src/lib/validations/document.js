import { z } from 'zod'

export const uploadDocumentSchema = z.object({
  documentType: z.string().min(3, 'Document type is required').max(80, 'Max 80 characters').trim(),
  fileUrl: z.string().url('Enter a valid URL').max(400, 'Max 400 characters'),
})

export const updateDocumentStatusSchema = z.object({
  documentId: z.string().min(2, 'Document record is required'),
  status: z.enum(['pending', 'approved', 'denied']),
  note: z.string().max(300, 'Max 300 characters').optional(),
})

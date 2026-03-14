import { z } from 'zod'

export const createCourseSchema = z.object({
  courseCode: z
    .string()
    .min(4, 'Course code is required')
    .max(12, 'Max 12 characters')
    .regex(/^[A-Z]{2,6}\s?\d{3}[A-Z]?$/, 'Use format like CSE 301')
    .transform((value) => value.toUpperCase().trim()),
  title: z.string().min(2, 'Title is required').max(120, 'Max 120 characters').trim(),
  credits: z.coerce.number().min(1, 'Min 1 credit').max(6, 'Max 6 credits'),
  departmentId: z.string().min(2, 'Select department'),
  termId: z.string().min(2, 'Select term'),
})

export const studentRiskSchema = z.object({
  studentId: z.string().min(2, 'Student is required'),
  riskLevel: z.enum(['on-track', 'at-risk', 'critical']),
  note: z.string().max(300, 'Max 300 characters').optional(),
})

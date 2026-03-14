import { z } from 'zod'

export const gradeEntrySchema = z.object({
  sectionId: z.string().min(2, 'Section is required'),
  studentId: z.string().min(2, 'Student is required'),
  letterGrade: z.enum(['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F']),
  feedback: z.string().max(400, 'Max 400 characters').optional(),
})

export const attendanceSchema = z.object({
  sectionId: z.string().min(2, 'Section is required'),
  studentId: z.string().min(2, 'Student is required'),
  status: z.enum(['present', 'absent', 'late', 'excused']),
  sessionDate: z.string().min(4, 'Select date'),
})

import { z } from 'zod'

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(72, 'Password is too long')

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email').trim(),
  password: passwordSchema,
})

export const signupSchema = z
  .object({
    fullName: z.string().min(2, 'Full name is required').max(80, 'Max 80 characters').trim(),
    email: z.string().email('Enter a valid email').trim(),
    role: z.enum(['student', 'faculty', 'admin'], {
      message: 'Select a role',
    }),
    password: passwordSchema,
    confirmPassword: z.string().min(8, 'Confirm your password'),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })

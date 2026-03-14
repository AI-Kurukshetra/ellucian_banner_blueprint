'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { createCourseSchema, studentRiskSchema } from '@/lib/validations/admin'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function createCourse(payload) {
  const parsed = createCourseSchema.safeParse(payload)

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors }
  }

  let supabase
  try {
    supabase = await createClient()
  } catch {
    return actionError('Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.')
  }
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return actionError('Unauthorized')
  }

  const { error } = await supabase.from('courses').insert({
    course_code: parsed.data.courseCode,
    title: parsed.data.title,
    credits: parsed.data.credits,
    department_id: parsed.data.departmentId,
    term_id: parsed.data.termId,
    user_id: user.id,
    capacity: 40,
  })

  if (error) {
    return actionError(error.message)
  }

  revalidatePath('/admin/courses')
  return { success: true }
}

export async function updateStudentRisk(payload) {
  const parsed = studentRiskSchema.safeParse(payload)

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors }
  }

  let supabase
  try {
    supabase = await createClient()
  } catch {
    return actionError('Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.')
  }
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return actionError('Unauthorized')
  }

  const { error } = await supabase
    .from('students')
    .update({
      risk_level: parsed.data.riskLevel,
      risk_note: parsed.data.note || null,
      user_id: user.id,
    })
    .eq('id', parsed.data.studentId)

  if (error) {
    return actionError(error.message)
  }

  revalidatePath('/admin/students')
  return { success: true }
}

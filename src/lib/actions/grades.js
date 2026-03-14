'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { attendanceSchema, gradeEntrySchema } from '@/lib/validations/grade'
import { logAuditEvent } from '@/lib/actions/audit'

const gradePointMap = {
  A: 4,
  'A-': 3.7,
  'B+': 3.3,
  B: 3,
  'B-': 2.7,
  'C+': 2.3,
  C: 2,
  'C-': 1.7,
  D: 1,
  F: 0,
}

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function submitGrade(payload) {
  const parsed = gradeEntrySchema.safeParse(payload)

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

  const { data: insertedGrade, error } = await supabase
    .from('grades')
    .insert({
      section_id: parsed.data.sectionId,
      student_id: parsed.data.studentId,
      letter_grade: parsed.data.letterGrade,
      grade_points: gradePointMap[parsed.data.letterGrade],
      feedback: parsed.data.feedback || null,
      graded_at: new Date().toISOString(),
      course_code: parsed.data.sectionId,
      course_title: 'Faculty Grade Submission',
      user_id: user.id,
    })
    .select('id')
    .single()

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'grades',
    entityId: insertedGrade?.id || null,
    action: 'submit_grade',
    payload: {
      section_id: parsed.data.sectionId,
      student_id: parsed.data.studentId,
      letter_grade: parsed.data.letterGrade,
    },
    userId: user.id,
  })

  revalidatePath('/faculty/grades')
  revalidatePath('/student/grades')
  return { success: true }
}

export async function submitAttendance(payload) {
  const parsed = attendanceSchema.safeParse(payload)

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

  const { data: student } = await supabase
    .from('students')
    .select('first_name, last_name')
    .eq('id', parsed.data.studentId)
    .maybeSingle()

  const studentName = student ? `${student.first_name || ''} ${student.last_name || ''}`.trim() : 'Student'

  const { data: insertedAttendance, error } = await supabase
    .from('attendance_records')
    .insert({
      section_id: parsed.data.sectionId,
      student_id: parsed.data.studentId,
      student_name: studentName,
      session_date: parsed.data.sessionDate,
      status: parsed.data.status,
      user_id: user.id,
    })
    .select('id')
    .single()

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'attendance_records',
    entityId: insertedAttendance?.id || null,
    action: 'submit_attendance',
    payload: {
      section_id: parsed.data.sectionId,
      student_id: parsed.data.studentId,
      status: parsed.data.status,
      session_date: parsed.data.sessionDate,
    },
    userId: user.id,
  })

  revalidatePath('/faculty/attendance')
  return { success: true }
}

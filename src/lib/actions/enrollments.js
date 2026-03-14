'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { enrollmentSchema, paymentSchema } from '@/lib/validations/enrollment'
import { logAuditEvent } from '@/lib/actions/audit'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function createEnrollment(payload) {
  const parsed = enrollmentSchema.safeParse(payload)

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

  const { data: insertedEnrollment, error } = await supabase
    .from('enrollments')
    .insert({
      section_id: parsed.data.sectionId,
      status: parsed.data.status,
      notes: parsed.data.notes || null,
      user_id: user.id,
      course_code: parsed.data.sectionId,
      course_title: 'Section Enrollment',
      term_name: 'Spring 2026',
    })
    .select('id')
    .single()

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'enrollments',
    entityId: insertedEnrollment?.id || null,
    action: 'create_enrollment',
    payload: {
      section_id: parsed.data.sectionId,
      status: parsed.data.status,
    },
    userId: user.id,
  })

  revalidatePath('/student/courses')
  revalidatePath('/student/dashboard')
  return { success: true }
}

export async function recordPayment(payload) {
  const parsed = paymentSchema.safeParse(payload)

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

  const { data: insertedPayment, error } = await supabase
    .from('payments')
    .insert({
      amount: parsed.data.amount,
      method: parsed.data.method,
      reference: parsed.data.reference,
      description: 'Manual payment submission',
      status: 'paid',
      due_date: new Date().toISOString(),
      paid_at: new Date().toISOString(),
      user_id: user.id,
    })
    .select('id')
    .single()

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'payments',
    entityId: insertedPayment?.id || null,
    action: 'record_payment',
    payload: {
      amount: parsed.data.amount,
      method: parsed.data.method,
      reference: parsed.data.reference,
    },
    userId: user.id,
  })

  revalidatePath('/student/finance')
  return { success: true }
}

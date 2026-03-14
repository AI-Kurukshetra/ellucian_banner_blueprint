'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { waitlistProcessSchema } from '@/lib/validations/waitlist'
import { logAuditEvent } from '@/lib/actions/audit'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function processWaitlist(payload) {
  const parsed = waitlistProcessSchema.safeParse(payload)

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

  const { data: waitlistEnrollment, error: enrollmentError } = await supabase
    .from('enrollments')
    .select('id, section_id, status, student_id')
    .eq('id', parsed.data.enrollmentId)
    .maybeSingle()

  if (enrollmentError) {
    return actionError(enrollmentError.message)
  }

  if (!waitlistEnrollment?.id || waitlistEnrollment.status !== 'waitlisted') {
    return actionError('Only waitlisted enrollments can be processed')
  }

  const { data: section, error: sectionError } = await supabase
    .from('sections')
    .select('id, seats_available')
    .eq('id', waitlistEnrollment.section_id)
    .maybeSingle()

  if (sectionError) {
    return actionError(sectionError.message)
  }

  if (!section?.id || Number(section.seats_available || 0) <= 0) {
    return actionError('No seats are currently available for this section')
  }

  const { error: updateEnrollmentError } = await supabase
    .from('enrollments')
    .update({
      status: 'enrolled',
      user_id: user.id,
    })
    .eq('id', waitlistEnrollment.id)

  if (updateEnrollmentError) {
    return actionError(updateEnrollmentError.message)
  }

  const { error: updateSectionError } = await supabase
    .from('sections')
    .update({
      seats_available: Number(section.seats_available || 0) - 1,
      user_id: user.id,
    })
    .eq('id', section.id)

  if (updateSectionError) {
    return actionError(updateSectionError.message)
  }

  await logAuditEvent({
    entityName: 'enrollments',
    entityId: waitlistEnrollment.id,
    action: 'process_waitlist_enrollment',
    payload: {
      section_id: waitlistEnrollment.section_id,
      student_id: waitlistEnrollment.student_id,
    },
    userId: user.id,
  })

  revalidatePath('/admin/waitlist')
  revalidatePath('/student/courses')
  revalidatePath('/student/dashboard')
  return { success: true }
}

'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { applySchedulingSuggestionSchema } from '@/lib/validations/scheduling'
import { logAuditEvent } from '@/lib/actions/audit'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function applySchedulingSuggestion(payload) {
  const parsed = applySchedulingSuggestionSchema.safeParse(payload)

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

  const { data: staffRecord } = await supabase
    .from('staff')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle()

  const isAdminFromMetadata = user.user_metadata?.role === 'admin'
  const isAdminFromStaff = Boolean(staffRecord?.id)

  if (!isAdminFromMetadata && !isAdminFromStaff) {
    return actionError('Only administrators can apply scheduling suggestions')
  }

  const { data: room, error: roomError } = await supabase
    .from('rooms')
    .select('id, capacity')
    .eq('id', parsed.data.suggestedRoomId)
    .maybeSingle()

  if (roomError) {
    return actionError(roomError.message)
  }

  if (!room?.id) {
    return actionError('Suggested room was not found')
  }

  const { count: enrolledCount, error: enrollmentError } = await supabase
    .from('enrollments')
    .select('id', { count: 'exact', head: true })
    .eq('section_id', parsed.data.sectionId)
    .eq('status', 'enrolled')

  if (enrollmentError) {
    return actionError(enrollmentError.message)
  }

  const calculatedSeats = Math.max(Number(room.capacity || 0) - Number(enrolledCount || 0), 0)

  const { error } = await supabase
    .from('sections')
    .update({
      room_id: parsed.data.suggestedRoomId,
      seats_available: calculatedSeats,
      user_id: user.id,
    })
    .eq('id', parsed.data.sectionId)

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'sections',
    entityId: parsed.data.sectionId,
    action: 'apply_smart_schedule_suggestion',
    payload: {
      suggested_room_id: parsed.data.suggestedRoomId,
      reason: parsed.data.reason || null,
    },
    userId: user.id,
  })

  revalidatePath('/admin/scheduling')
  revalidatePath('/admin/courses')
  return { success: true }
}

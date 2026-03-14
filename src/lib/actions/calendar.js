'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { bulkCalendarImportSchema, calendarEventSchema } from '@/lib/validations/calendar'
import { logAuditEvent } from '@/lib/actions/audit'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

function normalizeCalendarEventInput(eventInput) {
  return {
    termId: eventInput.termId,
    title: eventInput.title,
    eventType: eventInput.eventType,
    startsOn: eventInput.startsOn,
    endsOn: eventInput.endsOn || eventInput.startsOn,
    audience: eventInput.audience || 'all',
    description: eventInput.description || '',
  }
}

function validateDateRange(startsOn, endsOn) {
  return new Date(endsOn).getTime() >= new Date(startsOn).getTime()
}

export async function createCalendarEvent(payload) {
  const parsed = calendarEventSchema.safeParse(payload)

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors }
  }

  if (!validateDateRange(parsed.data.startsOn, parsed.data.endsOn)) {
    return actionError('End date must be on or after start date')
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

  const { data: inserted, error } = await supabase
    .from('academic_calendar_events')
    .insert({
      term_id: parsed.data.termId,
      title: parsed.data.title,
      event_type: parsed.data.eventType,
      starts_on: parsed.data.startsOn,
      ends_on: parsed.data.endsOn,
      audience: parsed.data.audience,
      description: parsed.data.description || null,
      user_id: user.id,
    })
    .select('id')
    .single()

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'academic_calendar_events',
    entityId: inserted?.id || null,
    action: 'create_calendar_event',
    payload: {
      title: parsed.data.title,
      event_type: parsed.data.eventType,
    },
    userId: user.id,
  })

  revalidatePath('/admin/calendar')
  revalidatePath('/student/calendar')
  return { success: true }
}

export async function importCalendarEvents(payload) {
  const parsed = bulkCalendarImportSchema.safeParse(payload)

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

  let incoming
  try {
    incoming = JSON.parse(parsed.data.eventsJson)
  } catch {
    return actionError('Invalid JSON. Provide an array of calendar event objects.')
  }

  if (!Array.isArray(incoming) || !incoming.length) {
    return actionError('JSON must be a non-empty array')
  }

  if (incoming.length > 50) {
    return actionError('Import limit is 50 events per request')
  }

  const normalized = incoming.map((item) => normalizeCalendarEventInput(item || {}))

  for (const item of normalized) {
    const validation = calendarEventSchema.safeParse(item)
    if (!validation.success) {
      return { error: validation.error.flatten().fieldErrors }
    }

    if (!validateDateRange(item.startsOn, item.endsOn)) {
      return actionError('Every imported event must have end date on or after start date')
    }
  }

  const rows = normalized.map((item) => ({
    term_id: item.termId,
    title: item.title,
    event_type: item.eventType,
    starts_on: item.startsOn,
    ends_on: item.endsOn,
    audience: item.audience,
    description: item.description || null,
    user_id: user.id,
  }))

  const { error } = await supabase
    .from('academic_calendar_events')
    .insert(rows)

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'academic_calendar_events',
    entityId: null,
    action: 'bulk_import_calendar_events',
    payload: {
      imported: rows.length,
    },
    userId: user.id,
  })

  revalidatePath('/admin/calendar')
  revalidatePath('/student/calendar')
  revalidatePath('/admin/data-tools')
  return { success: true, imported: rows.length }
}

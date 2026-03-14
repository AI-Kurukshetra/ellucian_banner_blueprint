'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { communicationSchema } from '@/lib/validations/communication'
import { logAuditEvent } from '@/lib/actions/audit'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function createCommunication(payload) {
  const parsed = communicationSchema.safeParse(payload)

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

  const { data: faculty } = await supabase
    .from('faculty')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle()

  const { data: inserted, error } = await supabase
    .from('communications')
    .insert({
      recipient_student_id: parsed.data.studentId,
      sender_faculty_id: faculty?.id || null,
      channel: parsed.data.channel,
      subject: parsed.data.subject,
      message: parsed.data.message,
      sent_at: new Date().toISOString(),
      user_id: user.id,
    })
    .select('id')
    .single()

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'communications',
    entityId: inserted?.id || null,
    action: 'create_communication',
    payload: {
      channel: parsed.data.channel,
      student_id: parsed.data.studentId,
      subject: parsed.data.subject,
    },
    userId: user.id,
  })

  revalidatePath('/faculty/dashboard')
  return { success: true }
}

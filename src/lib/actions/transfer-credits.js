'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { transferCreditEvaluationSchema } from '@/lib/validations/transfer-credit'
import { logAuditEvent } from '@/lib/actions/audit'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function evaluateTransferCredit(payload) {
  const parsed = transferCreditEvaluationSchema.safeParse(payload)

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

  const acceptedCredits = parsed.data.status === 'denied'
    ? 0
    : (parsed.data.creditsAccepted ?? null)

  const { error } = await supabase
    .from('transfer_credits')
    .update({
      status: parsed.data.status,
      credits_accepted: acceptedCredits,
      mapped_course_code: parsed.data.mappedCourseCode || null,
      evaluator_notes: parsed.data.evaluatorNotes || null,
      evaluated_at: new Date().toISOString(),
      user_id: user.id,
    })
    .eq('id', parsed.data.transferCreditId)

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'transfer_credits',
    entityId: parsed.data.transferCreditId,
    action: 'evaluate_transfer_credit',
    payload: {
      status: parsed.data.status,
      credits_accepted: acceptedCredits,
      mapped_course_code: parsed.data.mappedCourseCode || null,
    },
    userId: user.id,
  })

  revalidatePath('/admin/transfer-credits')
  return { success: true }
}

'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { financialAidStatusSchema } from '@/lib/validations/financial-aid'
import { logAuditEvent } from '@/lib/actions/audit'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function updateFinancialAidStatus(payload) {
  const parsed = financialAidStatusSchema.safeParse(payload)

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

  const updatePayload = {
    status: parsed.data.status,
    user_id: user.id,
  }

  if (parsed.data.status === 'disbursed') {
    updatePayload.awarded_on = new Date().toISOString().slice(0, 10)
  }

  const { error } = await supabase
    .from('financial_aid')
    .update(updatePayload)
    .eq('id', parsed.data.aidId)

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'financial_aid',
    entityId: parsed.data.aidId,
    action: 'update_financial_aid',
    payload: {
      status: parsed.data.status,
      note: parsed.data.note || null,
    },
    userId: user.id,
  })

  revalidatePath('/admin/financial-aid')
  revalidatePath('/student/finance')
  return { success: true }
}

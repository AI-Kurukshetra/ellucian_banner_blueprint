'use server'

import { dataExportSchema } from '@/lib/validations/data-tools'
import { createClient } from '@/lib/supabase/server'
import { logAuditEvent } from '@/lib/actions/audit'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function requestDataExport(payload) {
  const parsed = dataExportSchema.safeParse(payload)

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

  await logAuditEvent({
    entityName: 'exports',
    entityId: null,
    action: 'request_data_export',
    payload: {
      entity: parsed.data.entity,
    },
    userId: user.id,
  })

  return {
    success: true,
    entity: parsed.data.entity,
    downloadUrl: `/api/admin/export?entity=${parsed.data.entity}`,
  }
}

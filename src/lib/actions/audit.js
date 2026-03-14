'use server'

import { createClient } from '@/lib/supabase/server'

export async function logAuditEvent({ entityName, entityId = null, action, payload = null, userId = null }) {
  try {
    const supabase = await createClient()

    await supabase.from('audit_logs').insert({
      entity_name: entityName,
      entity_id: entityId,
      action,
      changed_by: userId || 'system',
      payload,
      user_id: userId,
    })
  } catch {
    // Audit failures should not block primary mutation flow.
  }
}

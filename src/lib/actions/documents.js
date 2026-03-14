'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { uploadDocumentSchema, updateDocumentStatusSchema } from '@/lib/validations/document'
import { logAuditEvent } from '@/lib/actions/audit'

function actionError(message, fields = {}) {
  return {
    error: {
      ...fields,
      _global: [message],
    },
  }
}

export async function uploadDocument(payload) {
  const parsed = uploadDocumentSchema.safeParse(payload)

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
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!student?.id) {
    return actionError('Student profile not found for this account')
  }

  const { data: inserted, error } = await supabase
    .from('documents')
    .insert({
      student_id: student.id,
      document_type: parsed.data.documentType,
      file_url: parsed.data.fileUrl,
      status: 'pending',
      uploaded_at: new Date().toISOString(),
      user_id: user.id,
    })
    .select('id')
    .single()

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'documents',
    entityId: inserted?.id || null,
    action: 'upload_document',
    payload: {
      document_type: parsed.data.documentType,
    },
    userId: user.id,
  })

  revalidatePath('/student/documents')
  return { success: true }
}

export async function updateDocumentStatus(payload) {
  const parsed = updateDocumentStatusSchema.safeParse(payload)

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
    return actionError('Only administrators can update document status')
  }

  const { error } = await supabase
    .from('documents')
    .update({
      status: parsed.data.status,
      user_id: user.id,
    })
    .eq('id', parsed.data.documentId)

  if (error) {
    return actionError(error.message)
  }

  await logAuditEvent({
    entityName: 'documents',
    entityId: parsed.data.documentId,
    action: 'update_document_status',
    payload: {
      status: parsed.data.status,
      note: parsed.data.note || null,
    },
    userId: user.id,
  })

  revalidatePath('/admin/documents')
  revalidatePath('/student/documents')
  return { success: true }
}

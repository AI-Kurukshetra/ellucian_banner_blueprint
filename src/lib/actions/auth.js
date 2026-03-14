'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { loginSchema, signupSchema } from '@/lib/validations/auth'
import { logAuditEvent } from '@/lib/actions/audit'

function makeError(fieldErrors = {}, globalMessage = 'Something went wrong') {
  return {
    error: {
      ...fieldErrors,
      _global: [globalMessage],
    },
  }
}

function normalizeName(fullName, email) {
  const safeName = (fullName || '').trim()
  const fallbackToken = (email || 'user')
    .split('@')[0]
    .replace(/[^a-zA-Z0-9._-]/g, ' ')
    .trim()

  if (!safeName && !fallbackToken) {
    return { firstName: 'Campus', lastName: 'User' }
  }

  const source = safeName || fallbackToken
  const parts = source
    .replace(/[._-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)

  const firstName = parts[0] || 'Campus'
  const lastName = parts.slice(1).join(' ') || 'User'

  return { firstName, lastName }
}

async function ensureRoleRecord({ supabase, userId, email, fullName, role }) {
  if (!userId || !email) return

  const { firstName, lastName } = normalizeName(fullName, email)

  async function ensureStudent() {
    const { data: existingByUser } = await supabase.from('students').select('id').eq('user_id', userId).maybeSingle()
    if (existingByUser?.id) return

    const { data: existingByEmail } = await supabase.from('students').select('id').eq('email', email).maybeSingle()
    if (existingByEmail?.id) {
      await supabase
        .from('students')
        .update({
          user_id: userId,
          first_name: firstName,
          last_name: lastName,
        })
        .eq('id', existingByEmail.id)
      return
    }

    await supabase.from('students').insert({
      user_id: userId,
      first_name: firstName,
      last_name: lastName,
      email,
      program: 'Undeclared',
      academic_standing: 'Good',
      risk_level: 'on-track',
      attendance_rate: 100,
    })
  }

  async function ensureFaculty() {
    const { data: existingByUser } = await supabase.from('faculty').select('id').eq('user_id', userId).maybeSingle()
    if (existingByUser?.id) return

    const { data: existingByEmail } = await supabase.from('faculty').select('id').eq('email', email).maybeSingle()
    if (existingByEmail?.id) {
      await supabase
        .from('faculty')
        .update({
          user_id: userId,
          first_name: firstName,
          last_name: lastName,
        })
        .eq('id', existingByEmail.id)
      return
    }

    await supabase.from('faculty').insert({
      user_id: userId,
      first_name: firstName,
      last_name: lastName,
      email,
      title: 'Faculty Member',
    })
  }

  async function ensureAdminStaff() {
    const { data: existingByUser } = await supabase.from('staff').select('id').eq('user_id', userId).maybeSingle()
    if (existingByUser?.id) return

    const { data: existingByEmail } = await supabase.from('staff').select('id').eq('email', email).maybeSingle()
    if (existingByEmail?.id) {
      await supabase
        .from('staff')
        .update({
          user_id: userId,
          first_name: firstName,
          last_name: lastName,
        })
        .eq('id', existingByEmail.id)
      return
    }

    await supabase.from('staff').insert({
      user_id: userId,
      first_name: firstName,
      last_name: lastName,
      email,
      position: 'Administrator',
    })
  }

  try {
    if (role === 'faculty') {
      await ensureFaculty()
      return
    }

    if (role === 'admin') {
      await ensureAdminStaff()
      return
    }

    await ensureStudent()
  } catch {
    // Provisioning is best-effort. Login/signup should still proceed.
  }
}

export async function loginWithEmail(payload) {
  const parsed = loginSchema.safeParse(payload)

  if (!parsed.success) {
    return {
      error: parsed.error.flatten().fieldErrors,
    }
  }

  let supabase
  try {
    supabase = await createClient()
  } catch {
    return makeError({}, 'Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.')
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  })

  if (error) {
    return makeError({}, error.message)
  }

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return makeError({}, 'Unable to resolve authenticated user')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name')
    .eq('id', user.id)
    .maybeSingle()

  const role = profile?.role || user.user_metadata?.role || 'student'
  const fullName = profile?.full_name || user.user_metadata?.full_name || user.email?.split('@')[0]

  await ensureRoleRecord({
    supabase,
    userId: user.id,
    email: user.email,
    fullName,
    role,
  })

  revalidatePath('/', 'layout')
  return { success: true, role }
}

export async function signupWithEmail(payload) {
  const parsed = signupSchema.safeParse(payload)

  if (!parsed.success) {
    return {
      error: parsed.error.flatten().fieldErrors,
    }
  }

  let supabase
  try {
    supabase = await createClient()
  } catch {
    return makeError({}, 'Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.')
  }

  const { fullName, email, password, role } = parsed.data

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role,
      },
    },
  })

  if (error) {
    return makeError({}, error.message)
  }

  if (data.user) {
    await ensureRoleRecord({
      supabase,
      userId: data.user.id,
      email,
      fullName,
      role,
    })

    await logAuditEvent({
      entityName: 'profiles',
      entityId: data.user.id,
      action: 'signup_profile_created',
      payload: {
        role,
        email,
      },
      userId: data.user.id,
    })
  }

  revalidatePath('/', 'layout')

  return {
    success: true,
    role,
    message: 'Account created successfully.',
  }
}

export async function logoutUser() {
  let supabase
  try {
    supabase = await createClient()
  } catch {
    return makeError({}, 'Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.')
  }
  const { error } = await supabase.auth.signOut()

  if (error) {
    return makeError({}, error.message)
  }

  await logAuditEvent({
    entityName: 'auth',
    action: 'logout',
    payload: null,
    userId: null,
  })

  revalidatePath('/', 'layout')
  return { success: true }
}

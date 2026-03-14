'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { loginSchema, signupSchema } from '@/lib/validations/auth'

function makeError(fieldErrors = {}, globalMessage = 'Something went wrong') {
  return {
    error: {
      ...fieldErrors,
      _global: [globalMessage],
    },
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
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  const role = profile?.role || user.user_metadata?.role || 'student'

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
    const { error: profileError } = await supabase.from('profiles').upsert({
      id: data.user.id,
      full_name: fullName,
      email,
      role,
      user_id: data.user.id,
    })

    if (profileError) {
      return makeError({}, profileError.message)
    }
  }

  revalidatePath('/', 'layout')

  return {
    success: true,
    role,
    message: 'Account created. If email confirmation is enabled, please verify your inbox before login.',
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

  revalidatePath('/', 'layout')
  return { success: true }
}

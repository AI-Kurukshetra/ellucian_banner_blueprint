import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const resourceConfig = {
  students: {
    table: 'students',
    select: 'id, first_name, last_name, email, program, gpa, risk_level, attendance_rate, created_at',
    defaultLimit: 100,
    orderBy: 'created_at',
  },
  faculty: {
    table: 'faculty',
    select: 'id, first_name, last_name, email, title, created_at',
    defaultLimit: 100,
    orderBy: 'created_at',
  },
  courses: {
    table: 'courses',
    select: 'id, course_code, title, credits, capacity, created_at',
    defaultLimit: 100,
    orderBy: 'course_code',
  },
  enrollments: {
    table: 'enrollments',
    select: 'id, student_id, section_id, course_code, course_title, term_name, status, enrolled_at',
    defaultLimit: 200,
    orderBy: 'enrolled_at',
  },
  grades: {
    table: 'grades',
    select: 'id, student_id, section_id, course_code, course_title, letter_grade, grade_points, graded_at',
    defaultLimit: 200,
    orderBy: 'graded_at',
  },
  transcripts: {
    table: 'transcripts',
    select: 'id, student_id, term_id, gpa_earned, credits_earned, honors, created_at',
    defaultLimit: 100,
    orderBy: 'created_at',
  },
  payments: {
    table: 'payments',
    select: 'id, student_id, description, amount, status, due_date, paid_at, method, reference, created_at',
    defaultLimit: 200,
    orderBy: 'created_at',
  },
  'financial-aid': {
    table: 'financial_aid',
    select: 'id, student_id, aid_type, amount, status, awarded_on, created_at',
    defaultLimit: 200,
    orderBy: 'created_at',
  },
  documents: {
    table: 'documents',
    select: 'id, student_id, document_type, file_url, status, uploaded_at, created_at',
    defaultLimit: 200,
    orderBy: 'uploaded_at',
  },
  communications: {
    table: 'communications',
    select: 'id, recipient_student_id, sender_faculty_id, channel, subject, message, sent_at, created_at',
    defaultLimit: 200,
    orderBy: 'sent_at',
  },
  notifications: {
    table: 'communications',
    select: 'id, recipient_student_id, channel, subject, message, sent_at',
    defaultLimit: 100,
    orderBy: 'sent_at',
  },
  integrations: {
    table: 'audit_logs',
    select: 'id, action, entity_name, payload, created_at',
    defaultLimit: 100,
    orderBy: 'created_at',
  },
}

async function getAuthenticatedSupabase() {
  let supabase
  try {
    supabase = await createClient()
  } catch {
    return { error: NextResponse.json({ error: 'Supabase is not configured' }, { status: 500 }) }
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return { error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) }
  }

  return { supabase }
}

export async function GET(request, { params }) {
  const config = resourceConfig[params.resource]

  if (!config) {
    return NextResponse.json({ error: 'Unknown resource' }, { status: 404 })
  }

  const auth = await getAuthenticatedSupabase()
  if (auth.error) return auth.error

  const url = new URL(request.url)
  const limit = Math.min(Number(url.searchParams.get('limit') || config.defaultLimit), 500)

  const { data, error } = await auth.supabase
    .from(config.table)
    .select(config.select)
    .order(config.orderBy, { ascending: false, nullsFirst: false })
    .limit(limit)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({
    resource: params.resource,
    count: data.length,
    data,
  })
}

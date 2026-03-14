import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const exportConfig = {
  students: {
    table: 'students',
    select: 'id, first_name, last_name, email, program, gpa, risk_level, attendance_rate, created_at',
  },
  courses: {
    table: 'courses',
    select: 'id, course_code, title, credits, capacity, created_at',
  },
  enrollments: {
    table: 'enrollments',
    select: 'id, student_id, section_id, course_code, course_title, term_name, status, enrolled_at',
  },
  grades: {
    table: 'grades',
    select: 'id, student_id, section_id, course_code, course_title, letter_grade, grade_points, graded_at',
  },
  payments: {
    table: 'payments',
    select: 'id, student_id, description, amount, status, due_date, paid_at, method, reference',
  },
  financial_aid: {
    table: 'financial_aid',
    select: 'id, student_id, aid_type, amount, status, awarded_on',
  },
  transfer_credits: {
    table: 'transfer_credits',
    select: 'id, student_id, source_institution, source_course_code, source_course_title, credits_attempted, credits_accepted, mapped_course_code, status, evaluated_at',
  },
  calendar_events: {
    table: 'academic_calendar_events',
    select: 'id, term_id, title, event_type, starts_on, ends_on, audience, description',
  },
}

function toCsv(rows = []) {
  if (!rows.length) return ''

  const headers = Object.keys(rows[0])
  const escaped = (value) => {
    if (value === null || value === undefined) return ''
    const stringified = String(value)
    const safe = stringified.replaceAll('"', '""')
    return /[",\n]/.test(safe) ? `"${safe}"` : safe
  }

  const lines = [headers.join(',')]

  rows.forEach((row) => {
    lines.push(headers.map((header) => escaped(row[header])).join(','))
  })

  return lines.join('\n')
}

export async function GET(request) {
  const url = new URL(request.url)
  const entity = url.searchParams.get('entity')
  const config = exportConfig[entity]

  if (!config) {
    return NextResponse.json({ error: 'Invalid export entity' }, { status: 400 })
  }

  let supabase
  try {
    supabase = await createClient()
  } catch {
    return NextResponse.json({ error: 'Supabase is not configured' }, { status: 500 })
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data, error } = await supabase
    .from(config.table)
    .select(config.select)
    .limit(5000)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const csv = toCsv(data || [])

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${entity}_export.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}

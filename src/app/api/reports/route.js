import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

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

function summarizeByStatus(rows = []) {
  return rows.reduce((acc, row) => {
    const status = row.status || 'unknown'
    acc[status] = (acc[status] || 0) + 1
    return acc
  }, {})
}

const dayMap = { mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6, sun: 7 }

function parseTimeToMinutes(timeLabel) {
  const match = String(timeLabel || '').trim().match(/^(\d{1,2}):(\d{2})\s*([AP]M)$/i)
  if (!match) return null

  let hour = Number(match[1])
  const minutes = Number(match[2])
  const period = match[3].toUpperCase()
  if (period === 'PM' && hour < 12) hour += 12
  if (period === 'AM' && hour === 12) hour = 0
  return (hour * 60) + minutes
}

function parseSchedule(schedule) {
  const parts = String(schedule || '').trim().match(/^([A-Za-z/]+)\s+(\d{1,2}:\d{2}\s*[AP]M)$/i)
  if (!parts) return null

  const days = parts[1]
    .split('/')
    .map((token) => token.trim().slice(0, 3).toLowerCase())
    .map((token) => dayMap[token])
    .filter(Boolean)

  if (!days.length) return null

  const startMinutes = parseTimeToMinutes(parts[2])
  if (startMinutes === null) return null

  const duration = days.length >= 2 ? 75 : 120
  return { days, startMinutes, endMinutes: startMinutes + duration }
}

function schedulesOverlap(a, b) {
  if (!a || !b) return false
  const sharedDay = a.days.some((day) => b.days.includes(day))
  if (!sharedDay) return false
  return a.startMinutes < b.endMinutes && b.startMinutes < a.endMinutes
}

export async function GET(request) {
  const auth = await getAuthenticatedSupabase()
  if (auth.error) return auth.error

  const url = new URL(request.url)
  const type = url.searchParams.get('type') || 'overview'

  if (type === 'enrollment') {
    const { data, error } = await auth.supabase
      .from('enrollments')
      .select('status')
      .limit(5000)

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    return NextResponse.json({
      type,
      totals: summarizeByStatus(data),
      total_records: data.length,
    })
  }

  if (type === 'academic-performance') {
    const { data, error } = await auth.supabase
      .from('grades')
      .select('letter_grade, grade_points')
      .limit(5000)

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    const avgGradePoints = data.length
      ? data.reduce((sum, row) => sum + Number(row.grade_points || 0), 0) / data.length
      : 0

    return NextResponse.json({
      type,
      average_grade_points: Number(avgGradePoints.toFixed(2)),
      grade_distribution: data.reduce((acc, row) => {
        const grade = row.letter_grade || 'unknown'
        acc[grade] = (acc[grade] || 0) + 1
        return acc
      }, {}),
      total_records: data.length,
    })
  }

  if (type === 'financial') {
    const [payments, aid] = await Promise.all([
      auth.supabase.from('payments').select('amount, status').limit(5000),
      auth.supabase.from('financial_aid').select('amount, status').limit(5000),
    ])

    if (payments.error) return NextResponse.json({ error: payments.error.message }, { status: 500 })
    if (aid.error) return NextResponse.json({ error: aid.error.message }, { status: 500 })

    const totalPayments = payments.data.reduce((sum, row) => sum + Number(row.amount || 0), 0)
    const totalAid = aid.data.reduce((sum, row) => sum + Number(row.amount || 0), 0)

    return NextResponse.json({
      type,
      payments_total_amount: Number(totalPayments.toFixed(2)),
      aid_total_amount: Number(totalAid.toFixed(2)),
      payment_status_breakdown: summarizeByStatus(payments.data),
      aid_status_breakdown: summarizeByStatus(aid.data),
    })
  }

  if (type === 'compliance') {
    const { data, error } = await auth.supabase
      .from('audit_logs')
      .select('entity_name, action, created_at')
      .order('created_at', { ascending: false })
      .limit(5000)

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    const byEntity = data.reduce((acc, row) => {
      const key = row.entity_name || 'unknown'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})

    const byAction = data.reduce((acc, row) => {
      const key = row.action || 'unknown'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})

    return NextResponse.json({
      type,
      total_events: data.length,
      by_entity: byEntity,
      by_action: byAction,
    })
  }

  if (type === 'scheduling') {
    const [sectionsRes, roomsRes, enrollmentsRes] = await Promise.all([
      auth.supabase
        .from('sections')
        .select('id, room_id, schedule')
        .limit(5000),
      auth.supabase
        .from('rooms')
        .select('id, capacity')
        .limit(2000),
      auth.supabase
        .from('enrollments')
        .select('section_id, status')
        .in('status', ['enrolled', 'waitlisted'])
        .limit(10000),
    ])

    if (sectionsRes.error) return NextResponse.json({ error: sectionsRes.error.message }, { status: 500 })
    if (roomsRes.error) return NextResponse.json({ error: roomsRes.error.message }, { status: 500 })
    if (enrollmentsRes.error) return NextResponse.json({ error: enrollmentsRes.error.message }, { status: 500 })

    const roomLookup = roomsRes.data.reduce((map, room) => {
      map[room.id] = Number(room.capacity || 0)
      return map
    }, {})

    const enrolledBySection = {}
    const waitlistedBySection = {}
    enrollmentsRes.data.forEach((enrollment) => {
      if (enrollment.status === 'enrolled') {
        enrolledBySection[enrollment.section_id] = (enrolledBySection[enrollment.section_id] || 0) + 1
      }
      if (enrollment.status === 'waitlisted') {
        waitlistedBySection[enrollment.section_id] = (waitlistedBySection[enrollment.section_id] || 0) + 1
      }
    })

    const enriched = sectionsRes.data.map((section) => {
      const capacity = roomLookup[section.room_id] || 40
      const enrolled = Number(enrolledBySection[section.id] || 0)
      const waitlisted = Number(waitlistedBySection[section.id] || 0)
      return {
        ...section,
        capacity,
        enrolled,
        waitlisted,
        utilization: capacity > 0 ? (enrolled / capacity) * 100 : 0,
        parsedSchedule: parseSchedule(section.schedule),
      }
    })

    let conflictCount = 0
    for (let i = 0; i < enriched.length; i += 1) {
      for (let j = i + 1; j < enriched.length; j += 1) {
        if (
          enriched[i].room_id &&
          enriched[i].room_id === enriched[j].room_id &&
          schedulesOverlap(enriched[i].parsedSchedule, enriched[j].parsedSchedule)
        ) {
          conflictCount += 1
        }
      }
    }

    const avgUtilization = enriched.length
      ? enriched.reduce((sum, row) => sum + row.utilization, 0) / enriched.length
      : 0

    return NextResponse.json({
      type,
      total_sections: enriched.length,
      average_utilization: Number(avgUtilization.toFixed(1)),
      room_conflicts: conflictCount,
      under_utilized_sections: enriched.filter((row) => row.enrolled > 0 && row.utilization < 40).length,
      high_utilization_sections: enriched.filter((row) => row.utilization >= 92).length,
      waitlist_pressure_sections: enriched.filter((row) => row.waitlisted > 0).length,
    })
  }

  const [enrollments, grades, payments, audit] = await Promise.all([
    auth.supabase.from('enrollments').select('id, status').limit(5000),
    auth.supabase.from('grades').select('id').limit(5000),
    auth.supabase.from('payments').select('id, amount, status').limit(5000),
    auth.supabase.from('audit_logs').select('id').limit(5000),
  ])

  if (enrollments.error) return NextResponse.json({ error: enrollments.error.message }, { status: 500 })
  if (grades.error) return NextResponse.json({ error: grades.error.message }, { status: 500 })
  if (payments.error) return NextResponse.json({ error: payments.error.message }, { status: 500 })
  if (audit.error) return NextResponse.json({ error: audit.error.message }, { status: 500 })

  return NextResponse.json({
    type: 'overview',
    enrollment_status_breakdown: summarizeByStatus(enrollments.data),
    grade_records: grades.data.length,
    payment_status_breakdown: summarizeByStatus(payments.data),
    audit_events: audit.data.length,
  })
}

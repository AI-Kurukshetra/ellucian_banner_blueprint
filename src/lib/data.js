import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  advisorInsights,
  adminEnrollmentTrend,
  mockAttendance,
  mockCalendarEvents,
  mockCommunications,
  mockCourses,
  mockDepartments,
  mockDocuments,
  mockEnrollments,
  mockFaculty,
  mockFinancialAid,
  mockGrades,
  mockPayments,
  mockRequirements,
  mockRooms,
  mockSections,
  mockStudents,
  mockTerms,
  mockTransferCredits,
  mockTranscripts,
} from '@/lib/mock-data'
import { normalizeRole } from '@/lib/roles'

async function getSupabaseClient() {
  try {
    return await createClient()
  } catch {
    return null
  }
}

export async function getCurrentUserWithRole() {
  const supabase = await getSupabaseClient()
  if (!supabase) return null

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) return null

  let fullName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Campus User'
  let role = normalizeRole(user.user_metadata?.role)

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name')
    .eq('id', user.id)
    .maybeSingle()

  if (profile?.role) role = normalizeRole(profile.role)
  if (profile?.full_name) fullName = profile.full_name

  return { user, role, fullName }
}

export async function requireAuthenticatedUser() {
  const session = await getCurrentUserWithRole()
  if (!session) redirect('/login')
  return session
}

async function safeSelect(queryBuilder, fallback) {
  try {
    const { data, error } = await queryBuilder
    if (error) return fallback
    if (!data) return fallback
    if (Array.isArray(data) && data.length === 0) return fallback
    return data
  } catch {
    return fallback
  }
}

function parseDateSafe(value) {
  if (!value) return null
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return null
  return parsed
}

function monthLabelFromDate(date) {
  if (!date) return null
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function sortMonthLabels(labels = []) {
  return [...labels].sort((a, b) => {
    const parsedA = parseDateSafe(`1 ${a}`)
    const parsedB = parseDateSafe(`1 ${b}`)
    if (!parsedA || !parsedB) return String(a).localeCompare(String(b))
    return parsedA.getTime() - parsedB.getTime()
  })
}

function countBy(rows = [], keySelector) {
  return rows.reduce((acc, row) => {
    const key = keySelector(row) || 'unknown'
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})
}

export async function getStudentDashboardData(userId) {
  const supabase = await getSupabaseClient()

  const fallbackStudent = mockStudents[0]
  const fallbackEnrollments = mockEnrollments
  const fallbackGrades = mockGrades.filter((item) => item.student_id === fallbackStudent.id)

  if (!supabase || !userId) {
    return {
      student: fallbackStudent,
      enrollments: fallbackEnrollments,
      grades: fallbackGrades,
      insights: advisorInsights,
    }
  }

  const [student, enrollments, grades] = await Promise.all([
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name, email, program, gpa, risk_level, attendance_rate')
        .eq('user_id', userId)
        .maybeSingle(),
      fallbackStudent,
    ),
    safeSelect(
      supabase
        .from('enrollments')
        .select('id, student_id, section_id, course_code, course_title, term_name, status')
        .eq('user_id', userId)
        .order('enrolled_at', { ascending: false })
        .limit(8),
      fallbackEnrollments,
    ),
    safeSelect(
      supabase
        .from('grades')
        .select('id, student_id, section_id, course_code, course_title, letter_grade, grade_points, graded_at')
        .eq('user_id', userId)
        .order('graded_at', { ascending: false })
        .limit(8),
      fallbackGrades,
    ),
  ])

  return {
    student,
    enrollments,
    grades,
    insights: advisorInsights,
  }
}

export async function getStudentCoursesData(userId) {
  const supabase = await getSupabaseClient()

  if (!supabase || !userId) {
    return {
      sections: mockSections,
      enrollments: mockEnrollments,
    }
  }

  const [sections, enrollments] = await Promise.all([
    safeSelect(
      supabase
        .from('sections')
        .select('id, section_code, course_code, course_title, term_name, schedule, mode, seats_available')
        .order('course_code', { ascending: true })
        .limit(15),
      mockSections,
    ),
    safeSelect(
      supabase
        .from('enrollments')
        .select('id, student_id, section_id, course_code, course_title, term_name, status')
        .eq('user_id', userId)
        .order('enrolled_at', { ascending: false })
        .limit(20),
      mockEnrollments,
    ),
  ])

  return { sections, enrollments }
}

export async function getStudentGradesData(userId) {
  const supabase = await getSupabaseClient()

  if (!supabase || !userId) {
    return {
      grades: mockGrades,
      student: mockStudents[0],
    }
  }

  const [student, grades] = await Promise.all([
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name, gpa, risk_level')
        .eq('user_id', userId)
        .maybeSingle(),
      mockStudents[0],
    ),
    safeSelect(
      supabase
        .from('grades')
        .select('id, course_code, course_title, letter_grade, grade_points, graded_at')
        .eq('user_id', userId)
        .order('graded_at', { ascending: false })
        .limit(20),
      mockGrades,
    ),
  ])

  return { student, grades }
}

export async function getStudentFinanceData(userId) {
  const supabase = await getSupabaseClient()

  if (!supabase || !userId) {
    return {
      payments: mockPayments,
      aid: mockFinancialAid.slice(0, 3),
    }
  }

  const [payments, aid] = await Promise.all([
    safeSelect(
      supabase
        .from('payments')
        .select('id, description, amount, status, due_date, method, reference')
        .eq('user_id', userId)
        .order('due_date', { ascending: true })
        .limit(20),
      mockPayments,
    ),
    safeSelect(
      supabase
        .from('financial_aid')
        .select('id, aid_type, amount, status')
        .eq('user_id', userId)
        .order('awarded_on', { ascending: false })
        .limit(10),
      mockFinancialAid.slice(0, 3),
    ),
  ])

  return { payments, aid }
}

export async function getFacultyDashboardData() {
  const supabase = await getSupabaseClient()

  if (!supabase) {
    return {
      faculty: mockFaculty[0],
      sections: mockSections,
      attendance: mockAttendance,
      students: mockStudents.slice(0, 12),
      communications: mockCommunications,
    }
  }

  const [sections, attendance, students, communications] = await Promise.all([
    safeSelect(
      supabase
        .from('sections')
        .select('id, section_code, course_code, course_title, term_name, schedule, mode, seats_available')
        .order('course_code', { ascending: true })
        .limit(20),
      mockSections,
    ),
    safeSelect(
      supabase
        .from('attendance_records')
        .select('id, section_id, student_id, student_name, session_date, status')
        .order('session_date', { ascending: false })
        .limit(20),
      mockAttendance,
    ),
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name, email, risk_level, gpa')
        .order('first_name', { ascending: true })
        .limit(20),
      mockStudents.slice(0, 12),
    ),
    safeSelect(
      supabase
        .from('communications')
        .select('id, recipient_student_id, sender_faculty_id, channel, subject, message, sent_at')
        .order('sent_at', { ascending: false })
        .limit(20),
      mockCommunications,
    ),
  ])

  return {
    faculty: mockFaculty[0],
    sections,
    attendance,
    students,
    communications,
  }
}

export async function getFacultyGradesData() {
  const supabase = await getSupabaseClient()

  if (!supabase) {
    return {
      sections: mockSections,
      students: mockStudents.slice(0, 12),
      grades: mockGrades,
    }
  }

  const [sections, students, grades] = await Promise.all([
    safeSelect(
      supabase
        .from('sections')
        .select('id, section_code, course_code, course_title, term_name')
        .order('course_code', { ascending: true })
        .limit(20),
      mockSections,
    ),
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name, email, risk_level, gpa')
        .order('first_name', { ascending: true })
        .limit(20),
      mockStudents.slice(0, 12),
    ),
    safeSelect(
      supabase
        .from('grades')
        .select('id, student_id, section_id, course_code, course_title, letter_grade, graded_at')
        .order('graded_at', { ascending: false })
        .limit(20),
      mockGrades,
    ),
  ])

  return { sections, students, grades }
}

export async function getFacultyAttendanceData() {
  const supabase = await getSupabaseClient()

  if (!supabase) {
    return {
      sections: mockSections,
      students: mockStudents.slice(0, 12),
      attendance: mockAttendance,
    }
  }

  const [sections, students, attendance] = await Promise.all([
    safeSelect(
      supabase
        .from('sections')
        .select('id, section_code, course_code, course_title')
        .order('course_code', { ascending: true })
        .limit(20),
      mockSections,
    ),
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name, email, risk_level, gpa')
        .order('first_name', { ascending: true })
        .limit(20),
      mockStudents.slice(0, 12),
    ),
    safeSelect(
      supabase
        .from('attendance_records')
        .select('id, section_id, student_id, student_name, session_date, status')
        .order('session_date', { ascending: false })
        .limit(25),
      mockAttendance,
    ),
  ])

  return { sections, students, attendance }
}

export async function getAdminDashboardData() {
  const supabase = await getSupabaseClient()

  if (!supabase) {
    return {
      stats: {
        totalStudents: mockStudents.length,
        atRiskStudents: mockStudents.filter((item) => item.gpa < 2).length,
        totalCourses: mockCourses.length,
        activeFaculty: mockFaculty.length,
      },
      trend: adminEnrollmentTrend,
      students: mockStudents,
    }
  }

  const [students, courses, faculty] = await Promise.all([
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name, email, risk_level, gpa')
        .order('first_name', { ascending: true })
        .limit(100),
      mockStudents,
    ),
    safeSelect(
      supabase.from('courses').select('id').limit(1000),
      mockCourses,
    ),
    safeSelect(
      supabase.from('faculty').select('id').limit(1000),
      mockFaculty,
    ),
  ])

  return {
    stats: {
      totalStudents: students.length,
      atRiskStudents: students.filter((item) => Number(item.gpa) < 2).length,
      totalCourses: courses.length,
      activeFaculty: faculty.length,
    },
    trend: adminEnrollmentTrend,
    students,
  }
}

export async function getAdminReportsData() {
  const supabase = await getSupabaseClient()

  const fallbackAuditLogs = [
    { id: 'audit-rpt-001', entity_name: 'enrollments', action: 'create_enrollment', created_at: '2026-03-01T10:00:00Z' },
    { id: 'audit-rpt-002', entity_name: 'grades', action: 'submit_grade', created_at: '2026-03-02T12:00:00Z' },
    { id: 'audit-rpt-003', entity_name: 'financial_aid', action: 'update_financial_aid', created_at: '2026-03-03T09:30:00Z' },
    { id: 'audit-rpt-004', entity_name: 'documents', action: 'update_document_status', created_at: '2026-03-04T08:50:00Z' },
    { id: 'audit-rpt-005', entity_name: 'sections', action: 'apply_smart_schedule_suggestion', created_at: '2026-03-05T11:15:00Z' },
  ]

  const [enrollments, grades, students, auditLogs] = !supabase
    ? [mockEnrollments, mockGrades, mockStudents, fallbackAuditLogs]
    : await Promise.all([
      safeSelect(
        supabase
          .from('enrollments')
          .select('id, status, course_code, enrolled_at, created_at')
          .order('enrolled_at', { ascending: false })
          .limit(6000),
        mockEnrollments,
      ),
      safeSelect(
        supabase
          .from('grades')
          .select('id, letter_grade, grade_points, course_code, graded_at, created_at')
          .order('graded_at', { ascending: false })
          .limit(6000),
        mockGrades,
      ),
      safeSelect(
        supabase
          .from('students')
          .select('id, first_name, last_name, gpa, risk_level, program')
          .limit(6000),
        mockStudents,
      ),
      safeSelect(
        supabase
          .from('audit_logs')
          .select('id, entity_name, action, created_at')
          .order('created_at', { ascending: false })
          .limit(3000),
        fallbackAuditLogs,
      ),
    ])

  const enrollmentStatusBreakdown = countBy(enrollments, (row) => row.status || 'unknown')
  const totalEnrollmentRecords = enrollments.length
  const enrolledCount = Number(enrollmentStatusBreakdown.enrolled || 0)
  const waitlistedCount = Number(enrollmentStatusBreakdown.waitlisted || 0)
  const droppedCount = Number(enrollmentStatusBreakdown.dropped || 0)
  const conversionDenominator = Math.max(enrolledCount + waitlistedCount + droppedCount, 1)
  const enrollmentConversionRate = Number(((enrolledCount / conversionDenominator) * 100).toFixed(1))

  const enrollmentTrendMap = {}
  enrollments.forEach((row) => {
    const date = parseDateSafe(row.enrolled_at || row.created_at)
    const label = monthLabelFromDate(date)
    if (!label) return
    if (!enrollmentTrendMap[label]) {
      enrollmentTrendMap[label] = { month: label, enrolled: 0, waitlisted: 0, dropped: 0 }
    }
    const status = row.status || 'unknown'
    if (status === 'enrolled') enrollmentTrendMap[label].enrolled += 1
    if (status === 'waitlisted') enrollmentTrendMap[label].waitlisted += 1
    if (status === 'dropped') enrollmentTrendMap[label].dropped += 1
  })

  const enrollmentTrend =
    Object.keys(enrollmentTrendMap).length > 0
      ? sortMonthLabels(Object.keys(enrollmentTrendMap)).map((label) => enrollmentTrendMap[label])
      : adminEnrollmentTrend

  const gradeDistribution = countBy(grades, (row) => row.letter_grade || 'unknown')
  const meanGradePoints = grades.length
    ? Number((grades.reduce((sum, row) => sum + Number(row.grade_points || 0), 0) / grades.length).toFixed(2))
    : 0
  const averageGpa = students.length
    ? Number((students.reduce((sum, row) => sum + Number(row.gpa || 0), 0) / students.length).toFixed(2))
    : 0
  const atRiskStudents = students.filter((row) => Number(row.gpa || 0) < 2.5 || row.risk_level === 'at-risk' || row.risk_level === 'critical').length
  const atRiskRate = students.length ? Number(((atRiskStudents / students.length) * 100).toFixed(1)) : 0

  const lowGradeCourseCounts = {}
  grades.forEach((grade) => {
    const normalized = String(grade.letter_grade || '').toUpperCase()
    const lowGrade = ['D', 'F', 'C-'].includes(normalized)
    if (!lowGrade || !grade.course_code) return
    lowGradeCourseCounts[grade.course_code] = (lowGradeCourseCounts[grade.course_code] || 0) + 1
  })

  const highRiskCourses = Object.entries(lowGradeCourseCounts)
    .map(([course_code, low_grade_count]) => ({ course_code, low_grade_count }))
    .sort((a, b) => b.low_grade_count - a.low_grade_count)
    .slice(0, 10)

  const complianceByEntity = countBy(auditLogs, (row) => row.entity_name || 'unknown')
  const complianceByAction = countBy(auditLogs, (row) => row.action || 'unknown')

  const now = new Date()
  const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000))
  const recentComplianceEvents = auditLogs.filter((log) => {
    const parsed = parseDateSafe(log.created_at)
    return parsed ? parsed >= thirtyDaysAgo : false
  }).length

  const complianceTrendMap = {}
  auditLogs.forEach((log) => {
    const date = parseDateSafe(log.created_at)
    const label = monthLabelFromDate(date)
    if (!label) return
    complianceTrendMap[label] = (complianceTrendMap[label] || 0) + 1
  })

  const complianceTrend = sortMonthLabels(Object.keys(complianceTrendMap)).map((month) => ({
    month,
    events: complianceTrendMap[month],
  }))

  return {
    summary: {
      totalEnrollmentRecords,
      enrollmentConversionRate,
      meanGradePoints,
      averageGpa,
      atRiskStudents,
      atRiskRate,
      totalComplianceEvents: auditLogs.length,
      recentComplianceEvents,
    },
    enrollment: {
      statusBreakdown: enrollmentStatusBreakdown,
      trend: enrollmentTrend,
    },
    academic: {
      gradeDistribution,
      highRiskCourses,
    },
    compliance: {
      byEntity: complianceByEntity,
      byAction: complianceByAction,
      trend: complianceTrend,
      latestEvents: auditLogs.slice(0, 20),
    },
  }
}

export async function getAdminCoursesData() {
  const supabase = await getSupabaseClient()

  if (!supabase) {
    return {
      courses: mockCourses,
      departments: mockDepartments,
      terms: mockTerms,
    }
  }

  const [courses, departments, terms] = await Promise.all([
    safeSelect(
      supabase
        .from('courses')
        .select('id, course_code, title, credits, department_id, term_id')
        .order('course_code', { ascending: true })
        .limit(100),
      mockCourses,
    ),
    safeSelect(
      supabase
        .from('departments')
        .select('id, name, code')
        .order('name', { ascending: true })
        .limit(20),
      mockDepartments,
    ),
    safeSelect(
      supabase
        .from('terms')
        .select('id, name, status')
        .order('name', { ascending: true })
        .limit(20),
      mockTerms,
    ),
  ])

  return { courses, departments, terms }
}

export async function getAdminStudentsData() {
  const supabase = await getSupabaseClient()

  if (!supabase) {
    return {
      students: mockStudents,
      atRisk: mockStudents.filter((item) => item.gpa < 2.5),
    }
  }

  const students = await safeSelect(
    supabase
      .from('students')
      .select('id, first_name, last_name, email, program, gpa, risk_level, attendance_rate')
      .order('first_name', { ascending: true })
      .limit(100),
    mockStudents,
  )

  return {
    students,
    atRisk: students.filter((item) => Number(item.gpa) < 2.5 || item.risk_level === 'at-risk' || item.risk_level === 'critical'),
  }
}

const gradeRank = {
  A: 10,
  'A-': 9,
  'B+': 8,
  B: 7,
  'B-': 6,
  'C+': 5,
  C: 4,
  'C-': 3,
  D: 2,
  F: 1,
}

function hasMetMinimumGrade(letterGrade, minGrade = 'C') {
  if (!letterGrade) return false
  const normalizedGrade = String(letterGrade).toUpperCase()
  const normalizedMinimum = String(minGrade).toUpperCase()
  if (!(normalizedGrade in gradeRank) || !(normalizedMinimum in gradeRank)) return false
  return gradeRank[normalizedGrade] >= gradeRank[normalizedMinimum]
}

function buildRequirementProgress({ requirements, grades }) {
  return requirements.map((requirement) => {
    const matchedGrade = (grades || []).find((grade) => {
      if (!grade?.course_code) return false
      return grade.course_code === requirement.course_code && hasMetMinimumGrade(grade.letter_grade, requirement.min_grade || 'C')
    })

    return {
      ...requirement,
      completed: Boolean(matchedGrade),
      completed_with: matchedGrade?.letter_grade || null,
    }
  })
}

function chunkArray(items, chunkSize) {
  const chunks = []
  for (let i = 0; i < items.length; i += chunkSize) {
    chunks.push(items.slice(i, i + chunkSize))
  }
  return chunks
}

function buildGraduationPlan({ progress, terms }) {
  const remaining = (progress || []).filter((item) => !item.completed)
  const courseLoadPerTerm = 3
  const termChunks = chunkArray(remaining, courseLoadPerTerm)
  const orderedTerms = Array.isArray(terms) ? terms : []
  const activeTermIndex = Math.max(orderedTerms.findIndex((term) => term.status === 'active'), 0)

  const roadmap = termChunks.map((chunk, index) => ({
    term_name: orderedTerms[activeTermIndex + index + 1]?.name || `Term + ${index + 1}`,
    course_count: chunk.length,
    courses: chunk.map((item) => ({
      course_code: item.course_code,
      course_title: item.course_title,
      min_grade: item.min_grade || 'C',
    })),
  }))

  return {
    remainingRequirements: remaining.length,
    termsNeeded: termChunks.length,
    projectedGraduationTerm:
      roadmap[roadmap.length - 1]?.term_name ||
      orderedTerms[activeTermIndex]?.name ||
      'On Track',
    roadmap,
  }
}

const dayMap = {
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
  sun: 7,
}

function parseTimeToMinutes(timeLabel) {
  if (!timeLabel) return null

  const match = String(timeLabel).trim().match(/^(\d{1,2}):(\d{2})\s*([AP]M)$/i)
  if (!match) return null

  let hour = Number(match[1])
  const minutes = Number(match[2])
  const period = match[3].toUpperCase()

  if (period === 'PM' && hour < 12) hour += 12
  if (period === 'AM' && hour === 12) hour = 0

  return (hour * 60) + minutes
}

function parseSchedule(schedule) {
  if (!schedule) return null

  const normalized = String(schedule).trim()
  const daysAndTime = normalized.match(/^([A-Za-z/]+)\s+(\d{1,2}:\d{2}\s*[AP]M)$/i)
  if (!daysAndTime) return null

  const rawDays = daysAndTime[1]
    .split('/')
    .map((token) => token.trim().slice(0, 3).toLowerCase())
    .filter(Boolean)

  const days = rawDays
    .map((token) => dayMap[token])
    .filter(Boolean)

  if (!days.length) return null

  const startMinutes = parseTimeToMinutes(daysAndTime[2])
  if (startMinutes === null) return null

  const durationByPattern = rawDays.length >= 2 ? 75 : 120

  return {
    days,
    startMinutes,
    endMinutes: startMinutes + durationByPattern,
  }
}

function schedulesOverlap(scheduleA, scheduleB) {
  if (!scheduleA || !scheduleB) return false

  const hasSharedDay = scheduleA.days.some((day) => scheduleB.days.includes(day))
  if (!hasSharedDay) return false

  return scheduleA.startMinutes < scheduleB.endMinutes && scheduleB.startMinutes < scheduleA.endMinutes
}

function isRoomAvailableForSection({ roomId, targetSection, sections }) {
  return !sections.some((section) => (
    section.id !== targetSection.id &&
    section.room_id === roomId &&
    schedulesOverlap(section.parsedSchedule, targetSection.parsedSchedule)
  ))
}

function formatRoomLabel(room) {
  if (!room) return 'Unassigned'
  if (room.name && room.room_number) return `${room.name} (${room.room_number})`
  return room.name || room.room_number || room.id
}

function buildSmartSchedulingAnalysis({ sections, rooms, enrollments }) {
  const enrolledBySection = {}
  const waitlistBySection = {}

  ;(enrollments || []).forEach((enrollment) => {
    if (enrollment.status === 'enrolled') {
      enrolledBySection[enrollment.section_id] = (enrolledBySection[enrollment.section_id] || 0) + 1
    }
    if (enrollment.status === 'waitlisted') {
      waitlistBySection[enrollment.section_id] = (waitlistBySection[enrollment.section_id] || 0) + 1
    }
  })

  const roomLookup = (rooms || []).reduce((map, room) => {
    map[room.id] = room
    return map
  }, {})

  const enrichedSections = (sections || []).map((section) => {
    const room = roomLookup[section.room_id] || null
    const roomCapacity = Number(room?.capacity || 40)
    const enrolled = Number(enrolledBySection[section.id] || 0)
    const waitlisted = Number(waitlistBySection[section.id] || 0)
    const utilization = roomCapacity > 0 ? (enrolled / roomCapacity) * 100 : 0

    return {
      ...section,
      room,
      room_label: formatRoomLabel(room),
      room_capacity: roomCapacity,
      enrolled,
      waitlisted,
      utilization,
      parsedSchedule: parseSchedule(section.schedule),
    }
  })

  const conflicts = []
  for (let i = 0; i < enrichedSections.length; i += 1) {
    for (let j = i + 1; j < enrichedSections.length; j += 1) {
      const first = enrichedSections[i]
      const second = enrichedSections[j]
      if (first.room_id && first.room_id === second.room_id && schedulesOverlap(first.parsedSchedule, second.parsedSchedule)) {
        conflicts.push({ first, second })
      }
    }
  }

  const suggestionSet = new Set()
  const suggestions = []

  function addSuggestion(payload) {
    const key = `${payload.type}:${payload.section_id}:${payload.suggested_room_id}`
    if (suggestionSet.has(key)) return
    suggestionSet.add(key)
    suggestions.push(payload)
  }

  function findBestRoom({ section, minCapacity, preferSmaller }) {
    const candidates = (rooms || [])
      .filter((room) => room.id !== section.room_id)
      .map((room) => ({
        ...room,
        capacity: Number(room.capacity || 0),
      }))
      .filter((room) => room.capacity >= minCapacity)
      .sort((a, b) => {
        if (preferSmaller) return a.capacity - b.capacity
        return b.capacity - a.capacity
      })

    return candidates.find((candidate) => isRoomAvailableForSection({
      roomId: candidate.id,
      targetSection: section,
      sections: enrichedSections,
    }))
  }

  enrichedSections.forEach((section) => {
    const currentCapacity = Number(section.room_capacity || 0)
    const requiredCapacity = Math.max(section.enrolled, 1)

    if (section.waitlisted > 0 || section.utilization >= 92) {
      const demandCapacity = Math.max(section.enrolled + section.waitlisted, requiredCapacity)
      const candidate = findBestRoom({
        section,
        minCapacity: demandCapacity,
        preferSmaller: false,
      })

      if (candidate && candidate.capacity > currentCapacity) {
        addSuggestion({
          id: `capacity-${section.id}-${candidate.id}`,
          type: 'capacity-expansion',
          section_id: section.id,
          section_label: `${section.course_code || 'Course'} ${section.section_code ? `(${section.section_code})` : ''}`.trim(),
          course_code: section.course_code,
          current_room_id: section.room_id,
          current_room_label: section.room_label,
          suggested_room_id: candidate.id,
          suggested_room_label: formatRoomLabel(candidate),
          current_utilization: section.utilization,
          suggested_utilization: candidate.capacity > 0 ? (section.enrolled / candidate.capacity) * 100 : section.utilization,
          impact_score: 88,
          reason: section.waitlisted > 0
            ? `Waitlist pressure detected (${section.waitlisted} students).`
            : 'Section is near full capacity.',
        })
      }
    }

    if (section.enrolled > 0 && section.utilization < 40) {
      const candidate = findBestRoom({
        section,
        minCapacity: requiredCapacity,
        preferSmaller: true,
      })

      if (candidate && candidate.capacity < currentCapacity) {
        addSuggestion({
          id: `utilization-${section.id}-${candidate.id}`,
          type: 'utilization-improvement',
          section_id: section.id,
          section_label: `${section.course_code || 'Course'} ${section.section_code ? `(${section.section_code})` : ''}`.trim(),
          course_code: section.course_code,
          current_room_id: section.room_id,
          current_room_label: section.room_label,
          suggested_room_id: candidate.id,
          suggested_room_label: formatRoomLabel(candidate),
          current_utilization: section.utilization,
          suggested_utilization: candidate.capacity > 0 ? (section.enrolled / candidate.capacity) * 100 : section.utilization,
          impact_score: 72,
          reason: 'Current room is under-utilized for enrolled demand.',
        })
      }
    }
  })

  conflicts.forEach((conflict) => {
    const moveTarget = conflict.first.utilization <= conflict.second.utilization ? conflict.first : conflict.second
    const candidate = findBestRoom({
      section: moveTarget,
      minCapacity: Math.max(moveTarget.enrolled, 1),
      preferSmaller: true,
    })

    if (candidate) {
      addSuggestion({
        id: `conflict-${moveTarget.id}-${candidate.id}`,
        type: 'conflict-resolution',
        section_id: moveTarget.id,
        section_label: `${moveTarget.course_code || 'Course'} ${moveTarget.section_code ? `(${moveTarget.section_code})` : ''}`.trim(),
        course_code: moveTarget.course_code,
        current_room_id: moveTarget.room_id,
        current_room_label: moveTarget.room_label,
        suggested_room_id: candidate.id,
        suggested_room_label: formatRoomLabel(candidate),
        current_utilization: moveTarget.utilization,
        suggested_utilization: candidate.capacity > 0 ? (moveTarget.enrolled / candidate.capacity) * 100 : moveTarget.utilization,
        impact_score: 95,
        reason: `Room-time conflict with ${conflict.first.id === moveTarget.id ? conflict.second.course_code : conflict.first.course_code}.`,
      })
    }
  })

  suggestions.sort((a, b) => b.impact_score - a.impact_score)

  const avgUtilization = enrichedSections.length
    ? enrichedSections.reduce((sum, section) => sum + section.utilization, 0) / enrichedSections.length
    : 0

  return {
    sections: enrichedSections,
    recommendations: suggestions.slice(0, 40),
    metrics: {
      totalSections: enrichedSections.length,
      averageUtilization: Number(avgUtilization.toFixed(1)),
      roomConflicts: conflicts.length,
      underUtilizedSections: enrichedSections.filter((section) => section.enrolled > 0 && section.utilization < 40).length,
      waitlistPressureSections: enrichedSections.filter((section) => section.waitlisted > 0).length,
      highUtilizationSections: enrichedSections.filter((section) => section.utilization >= 92).length,
      recommendedMoves: suggestions.length,
    },
  }
}

export async function getStudentDocumentsData(userId) {
  const supabase = await getSupabaseClient()

  const fallbackStudent = mockStudents[0]
  const fallbackDocuments = mockDocuments.filter((item) => item.student_id === fallbackStudent.id)

  if (!supabase || !userId) {
    return {
      student: fallbackStudent,
      documents: fallbackDocuments,
    }
  }

  const student = await safeSelect(
    supabase
      .from('students')
      .select('id, first_name, last_name, email, program')
      .eq('user_id', userId)
      .maybeSingle(),
    fallbackStudent,
  )

  const documents = await safeSelect(
    supabase
      .from('documents')
      .select('id, student_id, document_type, file_url, status, uploaded_at')
      .eq('student_id', student.id)
      .order('uploaded_at', { ascending: false })
      .limit(40),
    fallbackDocuments,
  )

  return { student, documents }
}

export async function getStudentPlanningData(userId) {
  const supabase = await getSupabaseClient()

  const fallbackStudent = mockStudents[0]
  const fallbackGrades = mockGrades.filter((item) => item.student_id === fallbackStudent.id)
  const fallbackTranscripts = mockTranscripts.filter((item) => item.student_id === fallbackStudent.id)
  const fallbackRequirements = mockRequirements.filter((item) => item.program === fallbackStudent.program)
  const fallbackTerms = mockTerms
  const fallbackProgress = buildRequirementProgress({
    requirements: fallbackRequirements,
    grades: fallbackGrades,
  })
  const fallbackPlan = buildGraduationPlan({
    progress: fallbackProgress,
    terms: fallbackTerms,
  })

  if (!supabase || !userId) {
    return {
      student: fallbackStudent,
      grades: fallbackGrades,
      transcripts: fallbackTranscripts,
      requirements: fallbackProgress,
      completedRequirements: fallbackProgress.filter((item) => item.completed).length,
      totalRequirements: fallbackProgress.length,
      remainingRequirements: fallbackPlan.remainingRequirements,
      termsNeeded: fallbackPlan.termsNeeded,
      projectedGraduationTerm: fallbackPlan.projectedGraduationTerm,
      roadmap: fallbackPlan.roadmap,
    }
  }

  const student = await safeSelect(
    supabase
      .from('students')
      .select('id, first_name, last_name, program, gpa, attendance_rate')
      .eq('user_id', userId)
      .maybeSingle(),
    fallbackStudent,
  )

  const [grades, transcripts, rawRequirements, terms] = await Promise.all([
    safeSelect(
      supabase
        .from('grades')
        .select('id, course_code, course_title, letter_grade, grade_points, graded_at')
        .eq('user_id', userId)
        .order('graded_at', { ascending: false })
        .limit(80),
      fallbackGrades,
    ),
    safeSelect(
      supabase
        .from('transcripts')
        .select('id, student_id, gpa_earned, credits_earned, honors, term:terms(name)')
        .eq('student_id', student.id)
        .order('created_at', { ascending: false })
        .limit(12),
      fallbackTranscripts,
    ),
    safeSelect(
      supabase
        .from('requirements')
        .select('id, min_grade, program:programs(name), course:courses(course_code, title)')
        .limit(300),
      [],
    ),
    safeSelect(
      supabase
        .from('terms')
        .select('id, name, status, start_date')
        .order('start_date', { ascending: true })
        .limit(20),
      fallbackTerms,
    ),
  ])

  const normalizedRequirements = (rawRequirements || [])
    .map((item) => ({
      id: item.id,
      min_grade: item.min_grade || 'C',
      program: item.program?.name || null,
      course_code: item.course?.course_code || null,
      course_title: item.course?.title || 'Required Course',
    }))
    .filter((item) => item.course_code && (!student.program || item.program === student.program))

  const requirementsForAudit = normalizedRequirements.length ? normalizedRequirements : fallbackRequirements
  const progress = buildRequirementProgress({ requirements: requirementsForAudit, grades })
  const graduationPlan = buildGraduationPlan({ progress, terms })

  return {
    student,
    grades,
    transcripts: transcripts.map((item) => ({
      ...item,
      term_name: item.term?.name || item.term_name || 'Term',
    })),
    requirements: progress,
    completedRequirements: progress.filter((item) => item.completed).length,
    totalRequirements: progress.length,
    remainingRequirements: graduationPlan.remainingRequirements,
    termsNeeded: graduationPlan.termsNeeded,
    projectedGraduationTerm: graduationPlan.projectedGraduationTerm,
    roadmap: graduationPlan.roadmap,
  }
}

export async function getStudentCalendarData() {
  const supabase = await getSupabaseClient()

  if (!supabase) {
    return {
      terms: mockTerms,
      events: mockCalendarEvents,
    }
  }

  const [terms, events] = await Promise.all([
    safeSelect(
      supabase
        .from('terms')
        .select('id, name, status, start_date, end_date')
        .order('start_date', { ascending: true })
        .limit(20),
      mockTerms,
    ),
    safeSelect(
      supabase
        .from('academic_calendar_events')
        .select('id, title, event_type, starts_on, ends_on, audience, description, term:terms(name)')
        .order('starts_on', { ascending: true })
        .limit(200),
      mockCalendarEvents,
    ),
  ])

  return {
    terms,
    events: events.map((item) => ({
      ...item,
      term_name: item.term?.name || item.term_name || 'All Terms',
    })),
  }
}

export async function getAdminWaitlistData() {
  const supabase = await getSupabaseClient()

  const fallbackWaitlisted = mockEnrollments
    .filter((item) => item.status === 'waitlisted')
    .map((item) => {
      const section = mockSections.find((sectionItem) => sectionItem.id === item.section_id)
      const student = mockStudents.find((studentItem) => studentItem.id === item.student_id)
      return {
        ...item,
        student_name: student ? `${student.first_name} ${student.last_name}` : item.student_id,
        seats_available: section?.seats_available ?? null,
        section_code: section?.section_code ?? null,
      }
    })

  if (!supabase) {
    return { waitlisted: fallbackWaitlisted }
  }

  const [waitlistedEnrollments, sections, students] = await Promise.all([
    safeSelect(
      supabase
        .from('enrollments')
        .select('id, student_id, section_id, course_code, course_title, term_name, status, enrolled_at')
        .eq('status', 'waitlisted')
        .order('enrolled_at', { ascending: true })
        .limit(200),
      fallbackWaitlisted,
    ),
    safeSelect(
      supabase
        .from('sections')
        .select('id, section_code, seats_available')
        .limit(400),
      mockSections,
    ),
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name')
        .limit(500),
      mockStudents,
    ),
  ])

  const sectionLookup = (sections || []).reduce((map, section) => {
    map[section.id] = section
    return map
  }, {})

  const studentLookup = (students || []).reduce((map, student) => {
    map[student.id] = `${student.first_name || ''} ${student.last_name || ''}`.trim()
    return map
  }, {})

  return {
    waitlisted: waitlistedEnrollments.map((item) => ({
      ...item,
      student_name: studentLookup[item.student_id] || item.student_id,
      seats_available: sectionLookup[item.section_id]?.seats_available ?? null,
      section_code: sectionLookup[item.section_id]?.section_code ?? null,
    })),
  }
}

export async function getAdminTransferCreditData() {
  const supabase = await getSupabaseClient()

  const fallbackRows = mockTransferCredits.map((credit) => {
    const student = mockStudents.find((item) => item.id === credit.student_id)
    return {
      ...credit,
      student_name: student ? `${student.first_name} ${student.last_name}` : credit.student_id,
    }
  })

  if (!supabase) {
    return { credits: fallbackRows }
  }

  const [transferCredits, students] = await Promise.all([
    safeSelect(
      supabase
        .from('transfer_credits')
        .select('id, student_id, source_institution, source_course_code, source_course_title, credits_attempted, credits_accepted, mapped_course_code, status, evaluator_notes, evaluated_at, created_at')
        .order('created_at', { ascending: false })
        .limit(200),
      fallbackRows,
    ),
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name')
        .limit(500),
      mockStudents,
    ),
  ])

  const studentLookup = (students || []).reduce((map, student) => {
    map[student.id] = `${student.first_name || ''} ${student.last_name || ''}`.trim()
    return map
  }, {})

  return {
    credits: transferCredits.map((item) => ({
      ...item,
      student_name: studentLookup[item.student_id] || item.student_id,
    })),
  }
}

export async function getAdminFinancialAidData() {
  const supabase = await getSupabaseClient()

  const fallbackAid = mockFinancialAid.slice(0, 20).map((aidItem) => {
    const student = mockStudents.find((item) => item.id === aidItem.student_id)
    return {
      ...aidItem,
      student_name: student ? `${student.first_name} ${student.last_name}` : aidItem.student_id,
      awarded_on: '2026-01-10',
    }
  })

  if (!supabase) {
    return { aid: fallbackAid }
  }

  const [aid, students] = await Promise.all([
    safeSelect(
      supabase
        .from('financial_aid')
        .select('id, student_id, aid_type, amount, status, awarded_on')
        .order('awarded_on', { ascending: false })
        .limit(300),
      fallbackAid,
    ),
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name')
        .limit(500),
      mockStudents,
    ),
  ])

  const studentLookup = (students || []).reduce((map, student) => {
    map[student.id] = `${student.first_name || ''} ${student.last_name || ''}`.trim()
    return map
  }, {})

  return {
    aid: aid.map((item) => ({
      ...item,
      student_name: studentLookup[item.student_id] || item.student_id,
    })),
  }
}

export async function getAdminDocumentsData() {
  const supabase = await getSupabaseClient()

  const fallbackDocuments = mockDocuments.map((document) => {
    const student = mockStudents.find((item) => item.id === document.student_id)
    return {
      ...document,
      student_name: student ? `${student.first_name} ${student.last_name}` : document.student_id,
      student_email: student?.email || null,
      program: student?.program || null,
    }
  })

  if (!supabase) {
    return { documents: fallbackDocuments }
  }

  const [documents, students] = await Promise.all([
    safeSelect(
      supabase
        .from('documents')
        .select('id, student_id, document_type, file_url, status, uploaded_at, created_at')
        .order('uploaded_at', { ascending: false })
        .limit(300),
      fallbackDocuments,
    ),
    safeSelect(
      supabase
        .from('students')
        .select('id, first_name, last_name, email, program')
        .limit(500),
      mockStudents,
    ),
  ])

  const studentLookup = (students || []).reduce((map, student) => {
    map[student.id] = {
      name: `${student.first_name || ''} ${student.last_name || ''}`.trim(),
      email: student.email || null,
      program: student.program || null,
    }
    return map
  }, {})

  return {
    documents: documents.map((document) => ({
      ...document,
      student_name: studentLookup[document.student_id]?.name || document.student_id,
      student_email: studentLookup[document.student_id]?.email || null,
      program: studentLookup[document.student_id]?.program || null,
    })),
  }
}

export async function getAdminSmartSchedulingData() {
  const supabase = await getSupabaseClient()

  if (!supabase) {
    return buildSmartSchedulingAnalysis({
      sections: mockSections,
      rooms: mockRooms,
      enrollments: mockEnrollments,
    })
  }

  const [sections, rooms, enrollments] = await Promise.all([
    safeSelect(
      supabase
        .from('sections')
        .select('id, section_code, course_code, course_title, term_name, schedule, mode, room_id, seats_available')
        .order('course_code', { ascending: true })
        .limit(600),
      mockSections,
    ),
    safeSelect(
      supabase
        .from('rooms')
        .select('id, name, room_number, capacity')
        .limit(300),
      mockRooms,
    ),
    safeSelect(
      supabase
        .from('enrollments')
        .select('id, section_id, status')
        .in('status', ['enrolled', 'waitlisted'])
        .limit(4000),
      mockEnrollments,
    ),
  ])

  return buildSmartSchedulingAnalysis({
    sections,
    rooms,
    enrollments,
  })
}

export async function getAdminCalendarData() {
  const supabase = await getSupabaseClient()

  if (!supabase) {
    return {
      terms: mockTerms,
      events: mockCalendarEvents,
    }
  }

  const [terms, events] = await Promise.all([
    safeSelect(
      supabase
        .from('terms')
        .select('id, name, status, start_date, end_date')
        .order('start_date', { ascending: true })
        .limit(40),
      mockTerms,
    ),
    safeSelect(
      supabase
        .from('academic_calendar_events')
        .select('id, title, event_type, starts_on, ends_on, audience, description, term:terms(name)')
        .order('starts_on', { ascending: true })
        .limit(250),
      mockCalendarEvents,
    ),
  ])

  return {
    terms,
    events: events.map((item) => ({
      ...item,
      term_name: item.term?.name || item.term_name || 'All Terms',
    })),
  }
}

export async function getAdminComplianceData() {
  const supabase = await getSupabaseClient()

  const fallbackLogs = [
    {
      id: 'audit-001',
      entity_name: 'enrollments',
      action: 'create_enrollment',
      changed_by: 'system',
      created_at: '2026-03-01T10:00:00Z',
    },
    {
      id: 'audit-002',
      entity_name: 'financial_aid',
      action: 'update_financial_aid',
      changed_by: 'system',
      created_at: '2026-03-02T11:30:00Z',
    },
    {
      id: 'audit-003',
      entity_name: 'transfer_credits',
      action: 'evaluate_transfer_credit',
      changed_by: 'system',
      created_at: '2026-03-05T08:45:00Z',
    },
  ]

  const logs = !supabase
    ? fallbackLogs
    : await safeSelect(
      supabase
        .from('audit_logs')
        .select('id, entity_name, action, changed_by, payload, created_at')
        .order('created_at', { ascending: false })
        .limit(250),
      fallbackLogs,
    )

  const byEntity = logs.reduce((map, log) => {
    map[log.entity_name || 'unknown'] = (map[log.entity_name || 'unknown'] || 0) + 1
    return map
  }, {})

  const byAction = logs.reduce((map, log) => {
    map[log.action || 'unknown'] = (map[log.action || 'unknown'] || 0) + 1
    return map
  }, {})

  return {
    logs,
    byEntity,
    byAction,
    total: logs.length,
  }
}

export async function getAdminDataToolsData() {
  const supabase = await getSupabaseClient()

  const fallbackCounts = {
    students: mockStudents.length,
    courses: mockCourses.length,
    enrollments: mockEnrollments.length,
    grades: mockGrades.length,
    financialAid: mockFinancialAid.length,
    transferCredits: mockTransferCredits.length,
    calendarEvents: mockCalendarEvents.length,
  }

  if (!supabase) {
    return { counts: fallbackCounts }
  }

  const [students, courses, enrollments, grades, financialAid, transferCredits, calendarEvents] = await Promise.all([
    safeSelect(supabase.from('students').select('id').limit(5000), []),
    safeSelect(supabase.from('courses').select('id').limit(5000), []),
    safeSelect(supabase.from('enrollments').select('id').limit(5000), []),
    safeSelect(supabase.from('grades').select('id').limit(5000), []),
    safeSelect(supabase.from('financial_aid').select('id').limit(5000), []),
    safeSelect(supabase.from('transfer_credits').select('id').limit(5000), []),
    safeSelect(supabase.from('academic_calendar_events').select('id').limit(5000), []),
  ])

  return {
    counts: {
      students: students.length,
      courses: courses.length,
      enrollments: enrollments.length,
      grades: grades.length,
      financialAid: financialAid.length,
      transferCredits: transferCredits.length,
      calendarEvents: calendarEvents.length,
    },
  }
}

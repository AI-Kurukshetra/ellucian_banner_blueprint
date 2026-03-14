import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  advisorInsights,
  adminEnrollmentTrend,
  mockAttendance,
  mockCourses,
  mockDepartments,
  mockEnrollments,
  mockFaculty,
  mockFinancialAid,
  mockGrades,
  mockPayments,
  mockSections,
  mockStudents,
  mockTerms,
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
    }
  }

  const [sections, attendance] = await Promise.all([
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
  ])

  return {
    faculty: mockFaculty[0],
    sections,
    attendance,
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

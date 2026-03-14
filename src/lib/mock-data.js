export const mockDepartments = [
  { id: 'dept-cs', name: 'Computer Science', code: 'CSE' },
  { id: 'dept-bus', name: 'Business', code: 'BUS' },
  { id: 'dept-eng', name: 'Engineering', code: 'ENG' },
]

export const mockTerms = [
  { id: 'term-spring-2026', name: 'Spring 2026', status: 'active' },
  { id: 'term-fall-2026', name: 'Fall 2026', status: 'planned' },
]

export const mockCourses = [
  { id: 'course-cse-101', course_code: 'CSE 101', title: 'Programming Fundamentals', credits: 3, department_id: 'dept-cs' },
  { id: 'course-cse-201', course_code: 'CSE 201', title: 'Data Structures', credits: 4, department_id: 'dept-cs' },
  { id: 'course-cse-220', course_code: 'CSE 220', title: 'Database Systems', credits: 3, department_id: 'dept-cs' },
  { id: 'course-cse-301', course_code: 'CSE 301', title: 'Operating Systems', credits: 4, department_id: 'dept-cs' },
  { id: 'course-cse-340', course_code: 'CSE 340', title: 'AI for Campus Operations', credits: 3, department_id: 'dept-cs' },
  { id: 'course-bus-110', course_code: 'BUS 110', title: 'Business Communication', credits: 3, department_id: 'dept-bus' },
  { id: 'course-bus-220', course_code: 'BUS 220', title: 'Financial Accounting', credits: 3, department_id: 'dept-bus' },
  { id: 'course-bus-245', course_code: 'BUS 245', title: 'Marketing Analytics', credits: 3, department_id: 'dept-bus' },
  { id: 'course-bus-301', course_code: 'BUS 301', title: 'Corporate Finance', credits: 4, department_id: 'dept-bus' },
  { id: 'course-bus-360', course_code: 'BUS 360', title: 'Entrepreneurship Lab', credits: 3, department_id: 'dept-bus' },
  { id: 'course-eng-101', course_code: 'ENG 101', title: 'Engineering Mechanics', credits: 4, department_id: 'dept-eng' },
  { id: 'course-eng-202', course_code: 'ENG 202', title: 'Thermodynamics', credits: 3, department_id: 'dept-eng' },
  { id: 'course-eng-250', course_code: 'ENG 250', title: 'Circuit Analysis', credits: 4, department_id: 'dept-eng' },
  { id: 'course-eng-310', course_code: 'ENG 310', title: 'Control Systems', credits: 3, department_id: 'dept-eng' },
  { id: 'course-eng-370', course_code: 'ENG 370', title: 'Sustainable Design Studio', credits: 3, department_id: 'dept-eng' },
]

export const mockFaculty = [
  { id: 'fac-001', first_name: 'Elena', last_name: 'Rodriguez', email: 'elena.rodriguez@nextgen.edu', department: 'Computer Science', title: 'Associate Professor' },
  { id: 'fac-002', first_name: 'Marcus', last_name: 'Lee', email: 'marcus.lee@nextgen.edu', department: 'Business', title: 'Senior Lecturer' },
  { id: 'fac-003', first_name: 'Priya', last_name: 'Nair', email: 'priya.nair@nextgen.edu', department: 'Engineering', title: 'Assistant Professor' },
  { id: 'fac-004', first_name: 'David', last_name: 'Kim', email: 'david.kim@nextgen.edu', department: 'Computer Science', title: 'Professor' },
  { id: 'fac-005', first_name: 'Fatima', last_name: 'Hassan', email: 'fatima.hassan@nextgen.edu', department: 'Business', title: 'Associate Professor' },
]

export const mockStudents = [
  { id: 'stu-001', first_name: 'Aarav', last_name: 'Shah', email: 'aarav.shah@student.nextgen.edu', program: 'BSc Computer Science', gpa: 3.7, risk_level: 'on-track', attendance_rate: 95 },
  { id: 'stu-002', first_name: 'Mia', last_name: 'Johnson', email: 'mia.johnson@student.nextgen.edu', program: 'BBA', gpa: 2.9, risk_level: 'on-track', attendance_rate: 88 },
  { id: 'stu-003', first_name: 'Noah', last_name: 'Patel', email: 'noah.patel@student.nextgen.edu', program: 'BEng Mechanical', gpa: 1.8, risk_level: 'at-risk', attendance_rate: 72 },
  { id: 'stu-004', first_name: 'Sophia', last_name: 'Garcia', email: 'sophia.garcia@student.nextgen.edu', program: 'BSc Computer Science', gpa: 3.5, risk_level: 'on-track', attendance_rate: 92 },
  { id: 'stu-005', first_name: 'Liam', last_name: 'Nguyen', email: 'liam.nguyen@student.nextgen.edu', program: 'BBA', gpa: 1.9, risk_level: 'at-risk', attendance_rate: 70 },
  { id: 'stu-006', first_name: 'Isabella', last_name: 'Brown', email: 'isabella.brown@student.nextgen.edu', program: 'BEng Electrical', gpa: 2.5, risk_level: 'on-track', attendance_rate: 84 },
  { id: 'stu-007', first_name: 'Ethan', last_name: 'Davis', email: 'ethan.davis@student.nextgen.edu', program: 'BSc Computer Science', gpa: 2.1, risk_level: 'at-risk', attendance_rate: 76 },
  { id: 'stu-008', first_name: 'Olivia', last_name: 'Miller', email: 'olivia.miller@student.nextgen.edu', program: 'BBA', gpa: 3.2, risk_level: 'on-track', attendance_rate: 90 },
  { id: 'stu-009', first_name: 'Benjamin', last_name: 'Wilson', email: 'benjamin.wilson@student.nextgen.edu', program: 'BEng Mechanical', gpa: 1.6, risk_level: 'critical', attendance_rate: 63 },
  { id: 'stu-010', first_name: 'Amelia', last_name: 'Anderson', email: 'amelia.anderson@student.nextgen.edu', program: 'BSc Computer Science', gpa: 2.7, risk_level: 'on-track', attendance_rate: 86 },
  { id: 'stu-011', first_name: 'Lucas', last_name: 'Thomas', email: 'lucas.thomas@student.nextgen.edu', program: 'BBA', gpa: 2.2, risk_level: 'at-risk', attendance_rate: 79 },
  { id: 'stu-012', first_name: 'Harper', last_name: 'Martinez', email: 'harper.martinez@student.nextgen.edu', program: 'BEng Electrical', gpa: 3.4, risk_level: 'on-track', attendance_rate: 93 },
  { id: 'stu-013', first_name: 'Henry', last_name: 'Moore', email: 'henry.moore@student.nextgen.edu', program: 'BSc Computer Science', gpa: 1.7, risk_level: 'critical', attendance_rate: 61 },
  { id: 'stu-014', first_name: 'Ava', last_name: 'Taylor', email: 'ava.taylor@student.nextgen.edu', program: 'BBA', gpa: 3.1, risk_level: 'on-track', attendance_rate: 89 },
  { id: 'stu-015', first_name: 'James', last_name: 'Jackson', email: 'james.jackson@student.nextgen.edu', program: 'BEng Mechanical', gpa: 2.6, risk_level: 'on-track', attendance_rate: 83 },
  { id: 'stu-016', first_name: 'Charlotte', last_name: 'White', email: 'charlotte.white@student.nextgen.edu', program: 'BSc Computer Science', gpa: 1.5, risk_level: 'critical', attendance_rate: 57 },
  { id: 'stu-017', first_name: 'Alexander', last_name: 'Harris', email: 'alexander.harris@student.nextgen.edu', program: 'BBA', gpa: 2.4, risk_level: 'at-risk', attendance_rate: 77 },
  { id: 'stu-018', first_name: 'Evelyn', last_name: 'Martin', email: 'evelyn.martin@student.nextgen.edu', program: 'BEng Electrical', gpa: 3.6, risk_level: 'on-track', attendance_rate: 94 },
  { id: 'stu-019', first_name: 'Daniel', last_name: 'Thompson', email: 'daniel.thompson@student.nextgen.edu', program: 'BSc Computer Science', gpa: 2.8, risk_level: 'on-track', attendance_rate: 87 },
  { id: 'stu-020', first_name: 'Ella', last_name: 'Ramirez', email: 'ella.ramirez@student.nextgen.edu', program: 'BBA', gpa: 2.0, risk_level: 'at-risk', attendance_rate: 74 },
]

export const mockRooms = [
  { id: 'room-innovation-201', name: 'Innovation Hall Room 201', room_number: '201', capacity: 90 },
  { id: 'room-innovation-320', name: 'Innovation Hall Lab 320', room_number: '320', capacity: 45 },
  { id: 'room-commerce-110', name: 'Commerce Center 110', room_number: '110', capacity: 50 },
  { id: 'room-engineering-410', name: 'Engineering Block 410', room_number: '410', capacity: 35 },
]

export const mockSections = [
  { id: 'sec-101', section_code: 'A1', course_code: 'CSE 201', course_title: 'Data Structures', term_name: 'Spring 2026', schedule: 'Mon/Wed 10:00 AM', mode: 'In-Person', room_id: 'room-innovation-201', seats_available: 6 },
  { id: 'sec-102', section_code: 'A2', course_code: 'CSE 220', course_title: 'Database Systems', term_name: 'Spring 2026', schedule: 'Tue/Thu 11:30 AM', mode: 'In-Person', room_id: 'room-innovation-201', seats_available: 4 },
  { id: 'sec-103', section_code: 'B1', course_code: 'BUS 220', course_title: 'Financial Accounting', term_name: 'Spring 2026', schedule: 'Mon/Wed 2:00 PM', mode: 'Hybrid', room_id: 'room-commerce-110', seats_available: 9 },
  { id: 'sec-104', section_code: 'C1', course_code: 'ENG 250', course_title: 'Circuit Analysis', term_name: 'Spring 2026', schedule: 'Tue/Thu 9:00 AM', mode: 'In-Person', room_id: 'room-engineering-410', seats_available: 3 },
  { id: 'sec-105', section_code: 'D1', course_code: 'CSE 340', course_title: 'AI for Campus Operations', term_name: 'Spring 2026', schedule: 'Fri 1:00 PM', mode: 'Online', room_id: 'room-innovation-320', seats_available: 11 },
]

export const mockEnrollments = [
  { id: 'enr-001', student_id: 'stu-001', section_id: 'sec-101', course_code: 'CSE 201', course_title: 'Data Structures', term_name: 'Spring 2026', status: 'enrolled' },
  { id: 'enr-002', student_id: 'stu-001', section_id: 'sec-102', course_code: 'CSE 220', course_title: 'Database Systems', term_name: 'Spring 2026', status: 'enrolled' },
  { id: 'enr-003', student_id: 'stu-001', section_id: 'sec-105', course_code: 'CSE 340', course_title: 'AI for Campus Operations', term_name: 'Spring 2026', status: 'waitlisted' },
  { id: 'enr-004', student_id: 'stu-001', section_id: 'sec-104', course_code: 'ENG 250', course_title: 'Circuit Analysis', term_name: 'Spring 2026', status: 'dropped' },
]

export const mockGrades = [
  { id: 'grd-001', student_id: 'stu-001', section_id: 'sec-101', course_code: 'CSE 201', course_title: 'Data Structures', letter_grade: 'A-', grade_points: 3.7, graded_at: '2026-02-21' },
  { id: 'grd-002', student_id: 'stu-001', section_id: 'sec-102', course_code: 'CSE 220', course_title: 'Database Systems', letter_grade: 'B+', grade_points: 3.3, graded_at: '2026-02-26' },
  { id: 'grd-003', student_id: 'stu-003', section_id: 'sec-104', course_code: 'ENG 250', course_title: 'Circuit Analysis', letter_grade: 'D', grade_points: 1.0, graded_at: '2026-02-18' },
  { id: 'grd-004', student_id: 'stu-005', section_id: 'sec-103', course_code: 'BUS 220', course_title: 'Financial Accounting', letter_grade: 'F', grade_points: 0, graded_at: '2026-02-28' },
  { id: 'grd-005', student_id: 'stu-009', section_id: 'sec-104', course_code: 'ENG 250', course_title: 'Circuit Analysis', letter_grade: 'D', grade_points: 1.0, graded_at: '2026-02-19' },
]

export const mockAttendance = [
  { id: 'att-001', section_id: 'sec-101', student_id: 'stu-001', student_name: 'Aarav Shah', session_date: '2026-03-02', status: 'present' },
  { id: 'att-002', section_id: 'sec-101', student_id: 'stu-003', student_name: 'Noah Patel', session_date: '2026-03-02', status: 'late' },
  { id: 'att-003', section_id: 'sec-101', student_id: 'stu-005', student_name: 'Liam Nguyen', session_date: '2026-03-02', status: 'absent' },
  { id: 'att-004', section_id: 'sec-102', student_id: 'stu-002', student_name: 'Mia Johnson', session_date: '2026-03-01', status: 'present' },
]

export const mockCommunications = [
  {
    id: 'com-001',
    recipient_student_id: 'stu-003',
    sender_faculty_id: 'fac-003',
    channel: 'email',
    subject: 'Academic Support Follow-up',
    message: 'Please schedule a mentoring session this week.',
    sent_at: '2026-03-01T09:20:00Z',
  },
  {
    id: 'com-002',
    recipient_student_id: 'stu-005',
    sender_faculty_id: 'fac-002',
    channel: 'sms',
    subject: 'Attendance Reminder',
    message: 'Your attendance is below threshold.',
    sent_at: '2026-03-02T12:10:00Z',
  },
]

export const mockPayments = [
  { id: 'pay-001', student_id: 'stu-001', description: 'Spring Tuition Installment 2', amount: 1450, status: 'pending', due_date: '2026-03-20', method: 'card', reference: 'TXN-3021' },
  { id: 'pay-002', student_id: 'stu-001', description: 'Lab Resource Fee', amount: 320, status: 'overdue', due_date: '2026-03-05', method: 'bank_transfer', reference: 'TXN-2982' },
  { id: 'pay-003', student_id: 'stu-001', description: 'Student Activity Fee', amount: 180, status: 'paid', due_date: '2026-02-12', method: 'card', reference: 'TXN-2810' },
]

export const mockFinancialAid = [
  { id: 'aid-001', student_id: 'stu-001', aid_type: 'Merit Scholarship', amount: 3000, status: 'approved' },
  { id: 'aid-002', student_id: 'stu-002', aid_type: 'Need-based Grant', amount: 2200, status: 'approved' },
  { id: 'aid-003', student_id: 'stu-003', aid_type: 'Emergency Relief Fund', amount: 1200, status: 'approved' },
  { id: 'aid-004', student_id: 'stu-004', aid_type: 'Merit Scholarship', amount: 2800, status: 'approved' },
  { id: 'aid-005', student_id: 'stu-006', aid_type: 'Research Assistantship', amount: 1500, status: 'pending' },
  { id: 'aid-006', student_id: 'stu-008', aid_type: 'Need-based Grant', amount: 2000, status: 'approved' },
  { id: 'aid-007', student_id: 'stu-010', aid_type: 'Merit Scholarship', amount: 2600, status: 'approved' },
  { id: 'aid-008', student_id: 'stu-012', aid_type: 'STEM Fellowship', amount: 3200, status: 'approved' },
  { id: 'aid-009', student_id: 'stu-018', aid_type: 'Research Assistantship', amount: 1800, status: 'approved' },
  { id: 'aid-010', student_id: 'stu-020', aid_type: 'Need-based Grant', amount: 2100, status: 'pending' },
]

export const mockDocuments = [
  {
    id: 'doc-001',
    student_id: 'stu-001',
    document_type: 'Official Transcript Request',
    file_url: 'https://example.com/docs/transcript-aarav.pdf',
    status: 'approved',
    uploaded_at: '2026-02-02T11:20:00Z',
  },
  {
    id: 'doc-002',
    student_id: 'stu-001',
    document_type: 'Financial Aid Verification',
    file_url: 'https://example.com/docs/aid-aarav.pdf',
    status: 'pending',
    uploaded_at: '2026-03-04T08:00:00Z',
  },
]

export const mockTranscripts = [
  { id: 'trn-001', student_id: 'stu-001', term_name: 'Spring 2026', gpa_earned: 3.7, credits_earned: 15, honors: "Dean's List" },
  { id: 'trn-002', student_id: 'stu-003', term_name: 'Spring 2026', gpa_earned: 1.8, credits_earned: 12, honors: null },
  { id: 'trn-003', student_id: 'stu-005', term_name: 'Spring 2026', gpa_earned: 1.9, credits_earned: 12, honors: null },
]

export const mockRequirements = [
  {
    id: 'req-001',
    program: 'BSc Computer Science',
    course_code: 'CSE 201',
    course_title: 'Data Structures',
    min_grade: 'C',
  },
  {
    id: 'req-002',
    program: 'BSc Computer Science',
    course_code: 'CSE 220',
    course_title: 'Database Systems',
    min_grade: 'C',
  },
  {
    id: 'req-003',
    program: 'BSc Computer Science',
    course_code: 'CSE 301',
    course_title: 'Operating Systems',
    min_grade: 'C',
  },
  {
    id: 'req-004',
    program: 'BBA',
    course_code: 'BUS 220',
    course_title: 'Financial Accounting',
    min_grade: 'C',
  },
  {
    id: 'req-005',
    program: 'BBA',
    course_code: 'BUS 301',
    course_title: 'Corporate Finance',
    min_grade: 'C',
  },
  {
    id: 'req-006',
    program: 'BEng Mechanical',
    course_code: 'ENG 250',
    course_title: 'Circuit Analysis',
    min_grade: 'C',
  },
]

export const mockCalendarEvents = [
  {
    id: 'cal-001',
    title: 'Add/Drop Deadline',
    event_type: 'registration',
    starts_on: '2026-01-30',
    ends_on: '2026-01-30',
    audience: 'all',
    description: 'Last day to update Spring schedules without late penalties.',
    term_name: 'Spring 2026',
  },
  {
    id: 'cal-002',
    title: 'Financial Aid Disbursement',
    event_type: 'financial',
    starts_on: '2026-02-05',
    ends_on: '2026-02-06',
    audience: 'students',
    description: 'Approved aid packages are posted to student ledgers.',
    term_name: 'Spring 2026',
  },
  {
    id: 'cal-003',
    title: 'Midterm Exam Window',
    event_type: 'academic',
    starts_on: '2026-03-16',
    ends_on: '2026-03-21',
    audience: 'students',
    description: 'Faculty run midterm assessments.',
    term_name: 'Spring 2026',
  },
]

export const mockTransferCredits = [
  {
    id: 'tc-001',
    student_id: 'stu-001',
    source_institution: 'Westlake Community College',
    source_course_code: 'CS-201',
    source_course_title: 'Discrete Mathematics',
    credits_attempted: 3,
    credits_accepted: null,
    mapped_course_code: null,
    status: 'pending',
    evaluator_notes: 'Awaiting transcript verification.',
    evaluated_at: null,
  },
  {
    id: 'tc-002',
    student_id: 'stu-003',
    source_institution: 'Riverbend Technical Institute',
    source_course_code: 'EE-140',
    source_course_title: 'Intro to Circuits',
    credits_attempted: 4,
    credits_accepted: 3,
    mapped_course_code: 'ENG 250',
    status: 'approved',
    evaluator_notes: '1 lab credit not transferable.',
    evaluated_at: '2026-03-01T10:20:00Z',
  },
  {
    id: 'tc-003',
    student_id: 'stu-005',
    source_institution: 'Lakeshore University',
    source_course_code: 'BUS-102',
    source_course_title: 'Business Communication',
    credits_attempted: 3,
    credits_accepted: 0,
    mapped_course_code: null,
    status: 'denied',
    evaluator_notes: 'Syllabus mismatch with equivalent requirement.',
    evaluated_at: '2026-03-06T09:00:00Z',
  },
]

export const adminEnrollmentTrend = [
  { month: 'Jan', enrolled: 210, waitlisted: 44, dropped: 18 },
  { month: 'Feb', enrolled: 228, waitlisted: 49, dropped: 15 },
  { month: 'Mar', enrolled: 245, waitlisted: 39, dropped: 12 },
  { month: 'Apr', enrolled: 257, waitlisted: 34, dropped: 16 },
  { month: 'May', enrolled: 268, waitlisted: 30, dropped: 11 },
  { month: 'Jun', enrolled: 276, waitlisted: 27, dropped: 9 },
]

export const advisorInsights = [
  'Your strongest area is in technical core courses. Maintain your current study cadence for CSE 201.',
  'Attendance dipped to 82% in one section. A two-week attendance streak can raise your risk score quickly.',
  'Completing one overdue fee before March 20 will unlock early registration for Fall 2026.',
]

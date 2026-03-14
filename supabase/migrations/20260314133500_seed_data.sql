insert into public.institutions (id, name, code, country, user_id)
values ('11111111-1111-1111-1111-111111111111', 'NextGen International University', 'NGIU', 'USA', null)
on conflict (id) do update
set name = excluded.name,
    code = excluded.code,
    country = excluded.country;

insert into public.departments (id, institution_id, name, code, description, user_id)
values
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111111', 'Computer Science', 'CSE', 'Computing and software systems', null),
  ('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111111', 'Business', 'BUS', 'Business and management programs', null),
  ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111111', 'Engineering', 'ENG', 'Mechanical and electrical engineering', null)
on conflict (id) do update
set name = excluded.name,
    code = excluded.code,
    description = excluded.description;

insert into public.programs (id, department_id, name, degree_level, duration_years, user_id)
values
  ('33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222201', 'BSc Computer Science', 'Undergraduate', 4, null),
  ('33333333-3333-3333-3333-333333333302', '22222222-2222-2222-2222-222222222202', 'BBA', 'Undergraduate', 4, null),
  ('33333333-3333-3333-3333-333333333303', '22222222-2222-2222-2222-222222222203', 'BEng Mechanical & Electrical', 'Undergraduate', 4, null)
on conflict (id) do update
set name = excluded.name,
    degree_level = excluded.degree_level,
    duration_years = excluded.duration_years;

insert into public.terms (id, name, start_date, end_date, status, user_id)
values
  ('44444444-4444-4444-4444-444444444401', 'Spring 2026', '2026-01-12', '2026-05-08', 'active', null),
  ('44444444-4444-4444-4444-444444444402', 'Fall 2026', '2026-08-24', '2026-12-18', 'planned', null)
on conflict (id) do update
set name = excluded.name,
    start_date = excluded.start_date,
    end_date = excluded.end_date,
    status = excluded.status;

insert into public.buildings (id, name, code, user_id)
values
  ('55555555-5555-5555-5555-555555555501', 'Innovation Hall', 'INH', null),
  ('55555555-5555-5555-5555-555555555502', 'Commerce Center', 'COM', null),
  ('55555555-5555-5555-5555-555555555503', 'Engineering Block', 'ENB', null)
on conflict (id) do update
set name = excluded.name,
    code = excluded.code;

insert into public.rooms (id, building_id, name, room_number, capacity, user_id)
values
  ('66666666-6666-6666-6666-666666666601', '55555555-5555-5555-5555-555555555501', 'Innovation Hall Room 201', '201', 45, null),
  ('66666666-6666-6666-6666-666666666602', '55555555-5555-5555-5555-555555555501', 'Innovation Hall Lab 320', '320', 35, null),
  ('66666666-6666-6666-6666-666666666603', '55555555-5555-5555-5555-555555555502', 'Commerce Center 110', '110', 50, null),
  ('66666666-6666-6666-6666-666666666604', '55555555-5555-5555-5555-555555555503', 'Engineering Block 410', '410', 40, null)
on conflict (id) do update
set name = excluded.name,
    room_number = excluded.room_number,
    capacity = excluded.capacity;

insert into public.courses (id, department_id, term_id, course_code, title, credits, capacity, user_id)
values
  ('77777777-7777-7777-7777-777777777701', '22222222-2222-2222-2222-222222222201', '44444444-4444-4444-4444-444444444401', 'CSE 101', 'Programming Fundamentals', 3, 45, null),
  ('77777777-7777-7777-7777-777777777702', '22222222-2222-2222-2222-222222222201', '44444444-4444-4444-4444-444444444401', 'CSE 201', 'Data Structures', 4, 40, null),
  ('77777777-7777-7777-7777-777777777703', '22222222-2222-2222-2222-222222222201', '44444444-4444-4444-4444-444444444401', 'CSE 220', 'Database Systems', 3, 40, null),
  ('77777777-7777-7777-7777-777777777704', '22222222-2222-2222-2222-222222222201', '44444444-4444-4444-4444-444444444402', 'CSE 301', 'Operating Systems', 4, 38, null),
  ('77777777-7777-7777-7777-777777777705', '22222222-2222-2222-2222-222222222201', '44444444-4444-4444-4444-444444444402', 'CSE 340', 'AI for Campus Operations', 3, 35, null),
  ('77777777-7777-7777-7777-777777777706', '22222222-2222-2222-2222-222222222202', '44444444-4444-4444-4444-444444444401', 'BUS 110', 'Business Communication', 3, 50, null),
  ('77777777-7777-7777-7777-777777777707', '22222222-2222-2222-2222-222222222202', '44444444-4444-4444-4444-444444444401', 'BUS 220', 'Financial Accounting', 3, 50, null),
  ('77777777-7777-7777-7777-777777777708', '22222222-2222-2222-2222-222222222202', '44444444-4444-4444-4444-444444444401', 'BUS 245', 'Marketing Analytics', 3, 45, null),
  ('77777777-7777-7777-7777-777777777709', '22222222-2222-2222-2222-222222222202', '44444444-4444-4444-4444-444444444402', 'BUS 301', 'Corporate Finance', 4, 40, null),
  ('77777777-7777-7777-7777-777777777710', '22222222-2222-2222-2222-222222222202', '44444444-4444-4444-4444-444444444402', 'BUS 360', 'Entrepreneurship Lab', 3, 30, null),
  ('77777777-7777-7777-7777-777777777711', '22222222-2222-2222-2222-222222222203', '44444444-4444-4444-4444-444444444401', 'ENG 101', 'Engineering Mechanics', 4, 45, null),
  ('77777777-7777-7777-7777-777777777712', '22222222-2222-2222-2222-222222222203', '44444444-4444-4444-4444-444444444401', 'ENG 202', 'Thermodynamics', 3, 42, null),
  ('77777777-7777-7777-7777-777777777713', '22222222-2222-2222-2222-222222222203', '44444444-4444-4444-4444-444444444401', 'ENG 250', 'Circuit Analysis', 4, 38, null),
  ('77777777-7777-7777-7777-777777777714', '22222222-2222-2222-2222-222222222203', '44444444-4444-4444-4444-444444444402', 'ENG 310', 'Control Systems', 3, 36, null),
  ('77777777-7777-7777-7777-777777777715', '22222222-2222-2222-2222-222222222203', '44444444-4444-4444-4444-444444444402', 'ENG 370', 'Sustainable Design Studio', 3, 34, null)
on conflict (id) do update
set title = excluded.title,
    credits = excluded.credits,
    capacity = excluded.capacity;

insert into public.faculty (id, user_id, first_name, last_name, email, department_id, title)
values
  ('88888888-8888-8888-8888-888888888801', null, 'Elena', 'Rodriguez', 'elena.rodriguez@nextgen.edu', '22222222-2222-2222-2222-222222222201', 'Associate Professor'),
  ('88888888-8888-8888-8888-888888888802', null, 'Marcus', 'Lee', 'marcus.lee@nextgen.edu', '22222222-2222-2222-2222-222222222202', 'Senior Lecturer'),
  ('88888888-8888-8888-8888-888888888803', null, 'Priya', 'Nair', 'priya.nair@nextgen.edu', '22222222-2222-2222-2222-222222222203', 'Assistant Professor'),
  ('88888888-8888-8888-8888-888888888804', null, 'David', 'Kim', 'david.kim@nextgen.edu', '22222222-2222-2222-2222-222222222201', 'Professor'),
  ('88888888-8888-8888-8888-888888888805', null, 'Fatima', 'Hassan', 'fatima.hassan@nextgen.edu', '22222222-2222-2222-2222-222222222202', 'Associate Professor')
on conflict (id) do update
set first_name = excluded.first_name,
    last_name = excluded.last_name,
    email = excluded.email,
    title = excluded.title;

insert into public.sections (id, course_id, faculty_id, room_id, section_code, schedule, mode, seats_available, course_code, course_title, term_name, user_id)
values
  ('99999999-9999-9999-9999-999999999901', '77777777-7777-7777-7777-777777777702', '88888888-8888-8888-8888-888888888801', '66666666-6666-6666-6666-666666666601', 'A1', 'Mon/Wed 10:00 AM', 'In-Person', 6, 'CSE 201', 'Data Structures', 'Spring 2026', null),
  ('99999999-9999-9999-9999-999999999902', '77777777-7777-7777-7777-777777777703', '88888888-8888-8888-8888-888888888804', '66666666-6666-6666-6666-666666666602', 'A2', 'Tue/Thu 11:30 AM', 'In-Person', 4, 'CSE 220', 'Database Systems', 'Spring 2026', null),
  ('99999999-9999-9999-9999-999999999903', '77777777-7777-7777-7777-777777777707', '88888888-8888-8888-8888-888888888802', '66666666-6666-6666-6666-666666666603', 'B1', 'Mon/Wed 2:00 PM', 'Hybrid', 9, 'BUS 220', 'Financial Accounting', 'Spring 2026', null),
  ('99999999-9999-9999-9999-999999999904', '77777777-7777-7777-7777-777777777713', '88888888-8888-8888-8888-888888888803', '66666666-6666-6666-6666-666666666604', 'C1', 'Tue/Thu 9:00 AM', 'In-Person', 3, 'ENG 250', 'Circuit Analysis', 'Spring 2026', null),
  ('99999999-9999-9999-9999-999999999905', '77777777-7777-7777-7777-777777777705', '88888888-8888-8888-8888-888888888804', '66666666-6666-6666-6666-666666666602', 'D1', 'Fri 1:00 PM', 'Online', 11, 'CSE 340', 'AI for Campus Operations', 'Spring 2026', null)
on conflict (id) do update
set section_code = excluded.section_code,
    schedule = excluded.schedule,
    mode = excluded.mode,
    seats_available = excluded.seats_available;

insert into public.students (id, user_id, first_name, last_name, email, program, gpa, academic_standing, risk_level, attendance_rate)
values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', null, 'Aarav', 'Shah', 'aarav.shah@student.nextgen.edu', 'BSc Computer Science', 3.70, 'Good', 'on-track', 95),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02', null, 'Mia', 'Johnson', 'mia.johnson@student.nextgen.edu', 'BBA', 2.90, 'Good', 'on-track', 88),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', null, 'Noah', 'Patel', 'noah.patel@student.nextgen.edu', 'BEng Mechanical', 1.80, 'Probation', 'at-risk', 72),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa04', null, 'Sophia', 'Garcia', 'sophia.garcia@student.nextgen.edu', 'BSc Computer Science', 3.50, 'Good', 'on-track', 92),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', null, 'Liam', 'Nguyen', 'liam.nguyen@student.nextgen.edu', 'BBA', 1.90, 'Probation', 'at-risk', 70),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', null, 'Isabella', 'Brown', 'isabella.brown@student.nextgen.edu', 'BEng Electrical', 2.50, 'Good', 'on-track', 84),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa07', null, 'Ethan', 'Davis', 'ethan.davis@student.nextgen.edu', 'BSc Computer Science', 2.10, 'Warning', 'at-risk', 76),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa08', null, 'Olivia', 'Miller', 'olivia.miller@student.nextgen.edu', 'BBA', 3.20, 'Good', 'on-track', 90),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', null, 'Benjamin', 'Wilson', 'benjamin.wilson@student.nextgen.edu', 'BEng Mechanical', 1.60, 'Probation', 'critical', 63),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa10', null, 'Amelia', 'Anderson', 'amelia.anderson@student.nextgen.edu', 'BSc Computer Science', 2.70, 'Good', 'on-track', 86),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', null, 'Lucas', 'Thomas', 'lucas.thomas@student.nextgen.edu', 'BBA', 2.20, 'Warning', 'at-risk', 79),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa12', null, 'Harper', 'Martinez', 'harper.martinez@student.nextgen.edu', 'BEng Electrical', 3.40, 'Good', 'on-track', 93),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa13', null, 'Henry', 'Moore', 'henry.moore@student.nextgen.edu', 'BSc Computer Science', 1.70, 'Probation', 'critical', 61),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa14', null, 'Ava', 'Taylor', 'ava.taylor@student.nextgen.edu', 'BBA', 3.10, 'Good', 'on-track', 89),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa15', null, 'James', 'Jackson', 'james.jackson@student.nextgen.edu', 'BEng Mechanical', 2.60, 'Good', 'on-track', 83),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa16', null, 'Charlotte', 'White', 'charlotte.white@student.nextgen.edu', 'BSc Computer Science', 1.50, 'Probation', 'critical', 57),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa17', null, 'Alexander', 'Harris', 'alexander.harris@student.nextgen.edu', 'BBA', 2.40, 'Warning', 'at-risk', 77),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa18', null, 'Evelyn', 'Martin', 'evelyn.martin@student.nextgen.edu', 'BEng Electrical', 3.60, 'Good', 'on-track', 94),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa19', null, 'Daniel', 'Thompson', 'daniel.thompson@student.nextgen.edu', 'BSc Computer Science', 2.80, 'Good', 'on-track', 87),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa20', null, 'Ella', 'Ramirez', 'ella.ramirez@student.nextgen.edu', 'BBA', 2.00, 'Warning', 'at-risk', 74)
on conflict (id) do update
set first_name = excluded.first_name,
    last_name = excluded.last_name,
    email = excluded.email,
    program = excluded.program,
    gpa = excluded.gpa,
    academic_standing = excluded.academic_standing,
    risk_level = excluded.risk_level,
    attendance_rate = excluded.attendance_rate;

insert into public.enrollments (id, student_id, section_id, course_code, course_title, term_name, status, user_id)
values
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb01', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', '99999999-9999-9999-9999-999999999901', 'CSE 201', 'Data Structures', 'Spring 2026', 'enrolled', null),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb02', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', null),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb03', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', '99999999-9999-9999-9999-999999999905', 'CSE 340', 'AI for Campus Operations', 'Spring 2026', 'waitlisted', null),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb04', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', '99999999-9999-9999-9999-999999999904', 'ENG 250', 'Circuit Analysis', 'Spring 2026', 'dropped', null),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb05', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', '99999999-9999-9999-9999-999999999904', 'ENG 250', 'Circuit Analysis', 'Spring 2026', 'enrolled', null),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb06', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'Spring 2026', 'enrolled', null),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb07', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', '99999999-9999-9999-9999-999999999904', 'ENG 250', 'Circuit Analysis', 'Spring 2026', 'enrolled', null),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb08', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa13', '99999999-9999-9999-9999-999999999901', 'CSE 201', 'Data Structures', 'Spring 2026', 'enrolled', null),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb09', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa16', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', null),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb10', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa20', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'Spring 2026', 'waitlisted', null)
on conflict (id) do update
set status = excluded.status,
    term_name = excluded.term_name;

insert into public.grades (id, enrollment_id, student_id, section_id, course_code, course_title, letter_grade, grade_points, graded_at, user_id)
values
  ('cccccccc-cccc-cccc-cccc-cccccccccc01', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb01', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', '99999999-9999-9999-9999-999999999901', 'CSE 201', 'Data Structures', 'A-', 3.70, '2026-02-21', null),
  ('cccccccc-cccc-cccc-cccc-cccccccccc02', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb02', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'B+', 3.30, '2026-02-26', null),
  ('cccccccc-cccc-cccc-cccc-cccccccccc03', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb05', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', '99999999-9999-9999-9999-999999999904', 'ENG 250', 'Circuit Analysis', 'D', 1.00, '2026-02-18', null),
  ('cccccccc-cccc-cccc-cccc-cccccccccc04', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb06', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'F', 0.00, '2026-02-28', null),
  ('cccccccc-cccc-cccc-cccc-cccccccccc05', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb07', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', '99999999-9999-9999-9999-999999999904', 'ENG 250', 'Circuit Analysis', 'D', 1.00, '2026-02-19', null),
  ('cccccccc-cccc-cccc-cccc-cccccccccc06', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb08', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa13', '99999999-9999-9999-9999-999999999901', 'CSE 201', 'Data Structures', 'D', 1.00, '2026-02-20', null),
  ('cccccccc-cccc-cccc-cccc-cccccccccc07', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb09', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa16', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'F', 0.00, '2026-02-20', null)
on conflict (id) do update
set letter_grade = excluded.letter_grade,
    grade_points = excluded.grade_points,
    graded_at = excluded.graded_at;

insert into public.financial_aid (id, student_id, aid_type, amount, status, awarded_on, user_id)
values
  ('dddddddd-dddd-dddd-dddd-dddddddddd01', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', 'Merit Scholarship', 3000, 'approved', '2026-01-10', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd02', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02', 'Need-based Grant', 2200, 'approved', '2026-01-10', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd03', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', 'Emergency Relief Fund', 1200, 'approved', '2026-01-18', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd04', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa04', 'Merit Scholarship', 2800, 'approved', '2026-01-09', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd05', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', 'Research Assistantship', 1500, 'pending', '2026-01-24', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd06', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa08', 'Need-based Grant', 2000, 'approved', '2026-01-14', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd07', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa10', 'Merit Scholarship', 2600, 'approved', '2026-01-11', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd08', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa12', 'STEM Fellowship', 3200, 'approved', '2026-01-12', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd09', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa18', 'Research Assistantship', 1800, 'approved', '2026-01-13', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd10', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa20', 'Need-based Grant', 2100, 'pending', '2026-01-25', null)
on conflict (id) do update
set aid_type = excluded.aid_type,
    amount = excluded.amount,
    status = excluded.status,
    awarded_on = excluded.awarded_on;

insert into public.payments (id, student_id, description, amount, status, due_date, paid_at, method, reference, user_id)
values
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee01', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', 'Spring Tuition Installment 2', 1450, 'pending', '2026-03-20', null, 'card', 'TXN-3021', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee02', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', 'Lab Resource Fee', 320, 'overdue', '2026-03-05', null, 'bank_transfer', 'TXN-2982', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee03', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', 'Student Activity Fee', 180, 'paid', '2026-02-12', '2026-02-10', 'card', 'TXN-2810', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee04', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02', 'Spring Tuition Installment 2', 1450, 'pending', '2026-03-20', null, 'card', 'TXN-3022', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee05', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', 'Spring Tuition Installment 2', 1450, 'pending', '2026-03-20', null, 'bank_transfer', 'TXN-3023', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee06', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa04', 'Spring Tuition Installment 2', 1450, 'paid', '2026-03-20', '2026-03-01', 'card', 'TXN-3024', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee07', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', 'Spring Tuition Installment 2', 1450, 'overdue', '2026-03-10', null, 'cash', 'TXN-3025', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee08', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', 'Library Upgrade Fee', 120, 'paid', '2026-02-20', '2026-02-18', 'card', 'TXN-3026', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee09', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa07', 'Exam Processing Fee', 90, 'pending', '2026-03-15', null, 'card', 'TXN-3027', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee10', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa08', 'Spring Tuition Installment 2', 1450, 'pending', '2026-03-20', null, 'bank_transfer', 'TXN-3028', null)
on conflict (id) do update
set description = excluded.description,
    amount = excluded.amount,
    status = excluded.status,
    due_date = excluded.due_date,
    paid_at = excluded.paid_at,
    method = excluded.method,
    reference = excluded.reference;

insert into public.requirements (id, program_id, course_id, requirement_type, min_grade, user_id)
values
  ('ffffffff-ffff-ffff-ffff-ffffffffff01', '33333333-3333-3333-3333-333333333301', '77777777-7777-7777-7777-777777777702', 'Core', 'C', null),
  ('ffffffff-ffff-ffff-ffff-ffffffffff02', '33333333-3333-3333-3333-333333333302', '77777777-7777-7777-7777-777777777707', 'Core', 'C', null),
  ('ffffffff-ffff-ffff-ffff-ffffffffff03', '33333333-3333-3333-3333-333333333303', '77777777-7777-7777-7777-777777777713', 'Core', 'C', null)
on conflict (id) do update
set requirement_type = excluded.requirement_type,
    min_grade = excluded.min_grade;

insert into public.transcripts (id, student_id, term_id, gpa_earned, credits_earned, honors, user_id)
values
  ('12121212-1212-1212-1212-121212121201', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', '44444444-4444-4444-4444-444444444401', 3.70, 15, 'Dean''s List', null),
  ('12121212-1212-1212-1212-121212121202', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', '44444444-4444-4444-4444-444444444401', 1.80, 12, null, null),
  ('12121212-1212-1212-1212-121212121203', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', '44444444-4444-4444-4444-444444444401', 1.90, 12, null, null)
on conflict (id) do update
set gpa_earned = excluded.gpa_earned,
    credits_earned = excluded.credits_earned,
    honors = excluded.honors;

insert into public.documents (id, student_id, document_type, file_url, status, uploaded_at, user_id)
values
  ('13131313-1313-1313-1313-131313131301', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', 'Transcript Request', 'https://example.com/docs/transcript-aarav.pdf', 'approved', now(), null),
  ('13131313-1313-1313-1313-131313131302', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', 'Financial Aid Proof', 'https://example.com/docs/aid-noah.pdf', 'pending', now(), null)
on conflict (id) do update
set document_type = excluded.document_type,
    file_url = excluded.file_url,
    status = excluded.status,
    uploaded_at = excluded.uploaded_at;

insert into public.communications (id, recipient_student_id, sender_faculty_id, channel, subject, message, sent_at, user_id)
values
  ('14141414-1414-1414-1414-141414141401', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', '88888888-8888-8888-8888-888888888803', 'email', 'Academic Support Follow-up', 'Please schedule a mentoring session this week.', now(), null),
  ('14141414-1414-1414-1414-141414141402', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', '88888888-8888-8888-8888-888888888802', 'sms', 'Attendance Reminder', 'Your attendance is below threshold.', now(), null)
on conflict (id) do update
set channel = excluded.channel,
    subject = excluded.subject,
    message = excluded.message,
    sent_at = excluded.sent_at;

insert into public.audit_logs (id, entity_name, entity_id, action, changed_by, payload, user_id)
values
  ('15151515-1515-1515-1515-151515151501', 'enrollments', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb01', 'seed_insert', 'system', '{"status":"enrolled"}', null),
  ('15151515-1515-1515-1515-151515151502', 'grades', 'cccccccc-cccc-cccc-cccc-cccccccccc03', 'seed_insert', 'system', '{"letter_grade":"D"}', null)
on conflict (id) do update
set action = excluded.action,
    changed_by = excluded.changed_by,
    payload = excluded.payload;

insert into public.attendance_records (id, section_id, student_id, student_name, session_date, status, user_id)
values
  ('16161616-1616-1616-1616-161616161601', '99999999-9999-9999-9999-999999999901', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', 'Aarav Shah', '2026-03-02', 'present', null),
  ('16161616-1616-1616-1616-161616161602', '99999999-9999-9999-9999-999999999901', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', 'Noah Patel', '2026-03-02', 'late', null),
  ('16161616-1616-1616-1616-161616161603', '99999999-9999-9999-9999-999999999901', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', 'Liam Nguyen', '2026-03-02', 'absent', null)
on conflict (id) do update
set student_name = excluded.student_name,
    session_date = excluded.session_date,
    status = excluded.status;

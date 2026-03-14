-- Realistic data top-up for expanded modules.
-- Safe to rerun via deterministic IDs + upserts.

insert into public.staff (id, user_id, first_name, last_name, email, department_id, position)
values
  ('7a7a7a7a-7a7a-7a7a-7a7a-7a7a7a7a7a01', null, 'Nora', 'Reed', 'nora.reed@nextgen.edu', '22222222-2222-2222-2222-222222222201', 'Registrar Director'),
  ('7a7a7a7a-7a7a-7a7a-7a7a-7a7a7a7a7a02', null, 'Victor', 'Chen', 'victor.chen@nextgen.edu', '22222222-2222-2222-2222-222222222202', 'Financial Aid Officer'),
  ('7a7a7a7a-7a7a-7a7a-7a7a-7a7a7a7a7a03', null, 'Maya', 'Brooks', 'maya.brooks@nextgen.edu', '22222222-2222-2222-2222-222222222203', 'Compliance Analyst')
on conflict (id) do update
set first_name = excluded.first_name,
    last_name = excluded.last_name,
    email = excluded.email,
    department_id = excluded.department_id,
    position = excluded.position;

insert into public.rooms (id, building_id, name, room_number, capacity, user_id)
values
  ('67676767-6767-6767-6767-676767676605', '55555555-5555-5555-5555-555555555501', 'Innovation Hall Seminar 118', '118', 18, null),
  ('67676767-6767-6767-6767-676767676606', '55555555-5555-5555-5555-555555555503', 'Engineering Studio 205', '205', 24, null)
on conflict (id) do update
set building_id = excluded.building_id,
    name = excluded.name,
    room_number = excluded.room_number,
    capacity = excluded.capacity;

insert into public.sections (
  id,
  course_id,
  faculty_id,
  room_id,
  section_code,
  schedule,
  mode,
  seats_available,
  course_code,
  course_title,
  term_name,
  user_id
)
values
  ('91919191-9191-9191-9191-919191919101', '77777777-7777-7777-7777-777777777704', '88888888-8888-8888-8888-888888888804', '66666666-6666-6666-6666-666666666601', 'E1', 'Mon/Wed 10:00 AM', 'In-Person', 2, 'CSE 301', 'Operating Systems', 'Spring 2026', null),
  ('91919191-9191-9191-9191-919191919102', '77777777-7777-7777-7777-777777777709', '88888888-8888-8888-8888-888888888802', '66666666-6666-6666-6666-666666666603', 'F1', 'Thu 4:00 PM', 'Hybrid', 22, 'BUS 301', 'Corporate Finance', 'Spring 2026', null),
  ('91919191-9191-9191-9191-919191919103', '77777777-7777-7777-7777-777777777712', '88888888-8888-8888-8888-888888888803', '66666666-6666-6666-6666-666666666604', 'G1', 'Tue/Thu 9:00 AM', 'In-Person', 9, 'ENG 202', 'Thermodynamics', 'Spring 2026', null),
  ('91919191-9191-9191-9191-919191919104', '77777777-7777-7777-7777-777777777701', '88888888-8888-8888-8888-888888888801', '67676767-6767-6767-6767-676767676605', 'H1', 'Mon/Wed 8:30 AM', 'In-Person', 1, 'CSE 101', 'Programming Fundamentals', 'Spring 2026', null)
on conflict (id) do update
set course_id = excluded.course_id,
    faculty_id = excluded.faculty_id,
    room_id = excluded.room_id,
    section_code = excluded.section_code,
    schedule = excluded.schedule,
    mode = excluded.mode,
    seats_available = excluded.seats_available,
    course_code = excluded.course_code,
    course_title = excluded.course_title,
    term_name = excluded.term_name;

insert into public.enrollments (
  id,
  student_id,
  section_id,
  course_code,
  course_title,
  term_name,
  status,
  notes,
  enrolled_at,
  user_id
)
values
  ('92929292-9292-9292-9292-929292929201', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', 'Core requirement', '2026-01-12T10:30:00Z', null),
  ('92929292-9292-9292-9292-929292929202', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa04', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', null, '2026-01-12T11:05:00Z', null),
  ('92929292-9292-9292-9292-929292929203', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', null, '2026-01-13T09:12:00Z', null),
  ('92929292-9292-9292-9292-929292929204', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa08', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', null, '2026-01-13T09:35:00Z', null),
  ('92929292-9292-9292-9292-929292929205', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa10', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', null, '2026-01-13T09:51:00Z', null),
  ('92929292-9292-9292-9292-929292929206', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa12', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', null, '2026-01-14T08:15:00Z', null),
  ('92929292-9292-9292-9292-929292929207', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa14', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', null, '2026-01-14T08:42:00Z', null),
  ('92929292-9292-9292-9292-929292929208', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa18', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'enrolled', null, '2026-01-15T07:55:00Z', null),
  ('92929292-9292-9292-9292-929292929209', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 1', '2026-01-17T12:20:00Z', null),
  ('92929292-9292-9292-9292-929292929210', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 2', '2026-01-17T12:24:00Z', null),
  ('92929292-9292-9292-9292-929292929211', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa07', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 3', '2026-01-17T12:28:00Z', null),
  ('92929292-9292-9292-9292-929292929212', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 4', '2026-01-17T12:33:00Z', null),
  ('92929292-9292-9292-9292-929292929213', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 5', '2026-01-17T12:37:00Z', null),
  ('92929292-9292-9292-9292-929292929214', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa13', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 6', '2026-01-17T12:44:00Z', null),
  ('92929292-9292-9292-9292-929292929215', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa15', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 7', '2026-01-17T12:52:00Z', null),
  ('92929292-9292-9292-9292-929292929216', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa17', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 8', '2026-01-17T12:58:00Z', null),
  ('92929292-9292-9292-9292-929292929217', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa19', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 9', '2026-01-17T13:01:00Z', null),
  ('92929292-9292-9292-9292-929292929218', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa20', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'Spring 2026', 'waitlisted', 'Waitlist rank 10', '2026-01-17T13:07:00Z', null),
  ('92929292-9292-9292-9292-929292929219', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'Spring 2026', 'enrolled', null, '2026-01-11T10:05:00Z', null),
  ('92929292-9292-9292-9292-929292929220', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa08', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'Spring 2026', 'enrolled', null, '2026-01-12T10:05:00Z', null),
  ('92929292-9292-9292-9292-929292929221', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa14', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'Spring 2026', 'enrolled', null, '2026-01-13T10:05:00Z', null),
  ('92929292-9292-9292-9292-929292929222', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa17', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'Spring 2026', 'enrolled', null, '2026-01-14T10:05:00Z', null),
  ('92929292-9292-9292-9292-929292929223', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'Spring 2026', 'dropped', 'Schedule conflict with part-time job', '2026-01-20T10:05:00Z', null),
  ('92929292-9292-9292-9292-929292929224', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa04', '91919191-9191-9191-9191-919191919101', 'CSE 301', 'Operating Systems', 'Spring 2026', 'enrolled', null, '2026-01-15T15:02:00Z', null),
  ('92929292-9292-9292-9292-929292929225', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', '91919191-9191-9191-9191-919191919101', 'CSE 301', 'Operating Systems', 'Spring 2026', 'enrolled', null, '2026-01-15T15:08:00Z', null),
  ('92929292-9292-9292-9292-929292929226', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa10', '91919191-9191-9191-9191-919191919101', 'CSE 301', 'Operating Systems', 'Spring 2026', 'enrolled', null, '2026-01-15T15:14:00Z', null),
  ('92929292-9292-9292-9292-929292929227', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa12', '91919191-9191-9191-9191-919191919101', 'CSE 301', 'Operating Systems', 'Spring 2026', 'enrolled', null, '2026-01-15T15:19:00Z', null),
  ('92929292-9292-9292-9292-929292929228', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa18', '91919191-9191-9191-9191-919191919101', 'CSE 301', 'Operating Systems', 'Spring 2026', 'enrolled', null, '2026-01-15T15:24:00Z', null),
  ('92929292-9292-9292-9292-929292929229', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:10:00Z', null),
  ('92929292-9292-9292-9292-929292929230', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:15:00Z', null),
  ('92929292-9292-9292-9292-929292929231', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa07', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:18:00Z', null),
  ('92929292-9292-9292-9292-929292929232', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:23:00Z', null),
  ('92929292-9292-9292-9292-929292929233', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:28:00Z', null),
  ('92929292-9292-9292-9292-929292929234', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa13', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:34:00Z', null),
  ('92929292-9292-9292-9292-929292929235', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa15', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:37:00Z', null),
  ('92929292-9292-9292-9292-929292929236', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa16', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:41:00Z', null),
  ('92929292-9292-9292-9292-929292929237', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa19', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:47:00Z', null),
  ('92929292-9292-9292-9292-929292929238', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa20', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T09:54:00Z', null),
  ('92929292-9292-9292-9292-929292929239', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T10:02:00Z', null),
  ('92929292-9292-9292-9292-929292929240', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T10:08:00Z', null),
  ('92929292-9292-9292-9292-929292929241', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa04', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T10:13:00Z', null),
  ('92929292-9292-9292-9292-929292929242', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T10:20:00Z', null),
  ('92929292-9292-9292-9292-929292929243', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa08', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T10:24:00Z', null),
  ('92929292-9292-9292-9292-929292929244', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa10', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'enrolled', null, '2026-01-16T10:29:00Z', null),
  ('92929292-9292-9292-9292-929292929245', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa12', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'waitlisted', 'Waitlist rank 1', '2026-01-17T16:10:00Z', null),
  ('92929292-9292-9292-9292-929292929246', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa14', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'waitlisted', 'Waitlist rank 2', '2026-01-17T16:14:00Z', null),
  ('92929292-9292-9292-9292-929292929247', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa18', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'waitlisted', 'Waitlist rank 3', '2026-01-17T16:20:00Z', null),
  ('92929292-9292-9292-9292-929292929248', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa17', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'Spring 2026', 'waitlisted', 'Waitlist rank 4', '2026-01-17T16:27:00Z', null),
  ('92929292-9292-9292-9292-929292929249', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', '91919191-9191-9191-9191-919191919102', 'BUS 301', 'Corporate Finance', 'Spring 2026', 'enrolled', null, '2026-01-19T11:02:00Z', null),
  ('92929292-9292-9292-9292-929292929250', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', '91919191-9191-9191-9191-919191919102', 'BUS 301', 'Corporate Finance', 'Spring 2026', 'enrolled', null, '2026-01-19T11:11:00Z', null),
  ('92929292-9292-9292-9292-929292929251', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', '91919191-9191-9191-9191-919191919103', 'ENG 202', 'Thermodynamics', 'Spring 2026', 'enrolled', null, '2026-01-20T08:10:00Z', null),
  ('92929292-9292-9292-9292-929292929252', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', '91919191-9191-9191-9191-919191919103', 'ENG 202', 'Thermodynamics', 'Spring 2026', 'enrolled', null, '2026-01-20T08:18:00Z', null),
  ('92929292-9292-9292-9292-929292929253', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa15', '91919191-9191-9191-9191-919191919103', 'ENG 202', 'Thermodynamics', 'Spring 2026', 'enrolled', null, '2026-01-20T08:26:00Z', null)
on conflict (id) do update
set student_id = excluded.student_id,
    section_id = excluded.section_id,
    course_code = excluded.course_code,
    course_title = excluded.course_title,
    term_name = excluded.term_name,
    status = excluded.status,
    notes = excluded.notes,
    enrolled_at = excluded.enrolled_at;

insert into public.grades (
  id,
  enrollment_id,
  student_id,
  section_id,
  course_code,
  course_title,
  letter_grade,
  grade_points,
  feedback,
  graded_at,
  user_id
)
values
  ('93939393-9393-9393-9393-939393939301', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'B', 3.00, 'Solid SQL fundamentals.', '2026-02-10T12:00:00Z', null),
  ('93939393-9393-9393-9393-939393939302', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa04', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'A', 4.00, 'Excellent normalization and query optimization.', '2026-02-11T12:00:00Z', null),
  ('93939393-9393-9393-9393-939393939303', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'C+', 2.30, 'Needs stronger indexing strategy.', '2026-02-12T12:00:00Z', null),
  ('93939393-9393-9393-9393-939393939304', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa08', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'B-', 2.70, null, '2026-02-13T12:00:00Z', null),
  ('93939393-9393-9393-9393-939393939305', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa10', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'A-', 3.70, null, '2026-02-14T12:00:00Z', null),
  ('93939393-9393-9393-9393-939393939306', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa12', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'C', 2.00, null, '2026-02-15T12:00:00Z', null),
  ('93939393-9393-9393-9393-939393939307', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa14', '99999999-9999-9999-9999-999999999902', 'CSE 220', 'Database Systems', 'D', 1.00, 'Missed key assignments.', '2026-02-16T12:00:00Z', null),
  ('93939393-9393-9393-9393-939393939308', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'C-', 1.70, 'Logic improving but still inconsistent.', '2026-02-20T14:00:00Z', null),
  ('93939393-9393-9393-9393-939393939309', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'F', 0.00, 'High absence impact.', '2026-02-20T14:05:00Z', null),
  ('93939393-9393-9393-9393-939393939310', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa07', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'D', 1.00, null, '2026-02-20T14:08:00Z', null),
  ('93939393-9393-9393-9393-939393939311', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', '91919191-9191-9191-9191-919191919104', 'CSE 101', 'Programming Fundamentals', 'B', 3.00, null, '2026-02-20T14:11:00Z', null),
  ('93939393-9393-9393-9393-939393939312', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'C', 2.00, null, '2026-02-21T09:30:00Z', null),
  ('93939393-9393-9393-9393-939393939313', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa17', '99999999-9999-9999-9999-999999999903', 'BUS 220', 'Financial Accounting', 'A-', 3.70, 'Strong financial statement analysis.', '2026-02-21T09:35:00Z', null),
  ('93939393-9393-9393-9393-939393939314', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa18', '91919191-9191-9191-9191-919191919101', 'CSE 301', 'Operating Systems', 'B+', 3.30, null, '2026-02-22T09:35:00Z', null),
  ('93939393-9393-9393-9393-939393939315', null, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', '91919191-9191-9191-9191-919191919103', 'ENG 202', 'Thermodynamics', 'A', 4.00, null, '2026-02-23T09:35:00Z', null)
on conflict (id) do update
set student_id = excluded.student_id,
    section_id = excluded.section_id,
    course_code = excluded.course_code,
    course_title = excluded.course_title,
    letter_grade = excluded.letter_grade,
    grade_points = excluded.grade_points,
    feedback = excluded.feedback,
    graded_at = excluded.graded_at;

insert into public.financial_aid (id, student_id, aid_type, amount, status, awarded_on, user_id)
values
  ('dddddddd-dddd-dddd-dddd-dddddddddd11', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', 'Retention Grant', 950, 'disbursed', '2026-02-02', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd12', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', 'Emergency Relief Fund', 700, 'denied', '2026-02-05', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd13', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', 'Need-based Grant', 1750, 'cancelled', '2026-02-08', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd14', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa15', 'Athletic Scholarship', 1200, 'pending', '2026-02-11', null),
  ('dddddddd-dddd-dddd-dddd-dddddddddd15', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa19', 'Merit Scholarship', 2600, 'approved', '2026-02-14', null)
on conflict (id) do update
set student_id = excluded.student_id,
    aid_type = excluded.aid_type,
    amount = excluded.amount,
    status = excluded.status,
    awarded_on = excluded.awarded_on;

insert into public.payments (id, student_id, description, amount, status, due_date, paid_at, method, reference, user_id)
values
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee11', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', 'Tuition Late Payment Plan', 480, 'overdue', '2026-03-01', null, 'bank_transfer', 'TXN-4101', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee12', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', 'Technology Fee', 220, 'paid', '2026-02-20', '2026-02-19T11:00:00Z', 'card', 'TXN-4102', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee13', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa15', 'Sports Facility Fee', 140, 'pending', '2026-03-22', null, 'cash', 'TXN-4103', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee14', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa18', 'Capstone Lab Deposit', 350, 'paid', '2026-02-25', '2026-02-24T09:00:00Z', 'card', 'TXN-4104', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee15', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa19', 'Residence Hall Fee', 780, 'pending', '2026-03-18', null, 'bank_transfer', 'TXN-4105', null),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeee16', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa20', 'Exam Retake Fee', 95, 'paid', '2026-02-28', '2026-02-27T13:00:00Z', 'card', 'TXN-4106', null)
on conflict (id) do update
set student_id = excluded.student_id,
    description = excluded.description,
    amount = excluded.amount,
    status = excluded.status,
    due_date = excluded.due_date,
    paid_at = excluded.paid_at,
    method = excluded.method,
    reference = excluded.reference;

insert into public.documents (id, student_id, document_type, file_url, status, uploaded_at, user_id)
values
  ('94949494-9494-9494-9494-949494949401', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02', 'Residency Verification', 'https://example.com/docs/residency-mia.pdf', 'pending', '2026-03-02T09:10:00Z', null),
  ('94949494-9494-9494-9494-949494949402', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', 'Program Transfer Petition', 'https://example.com/docs/program-transfer-noah.pdf', 'denied', '2026-03-03T10:20:00Z', null),
  ('94949494-9494-9494-9494-949494949403', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa04', 'Internship Approval Form', 'https://example.com/docs/internship-sophia.pdf', 'approved', '2026-03-04T11:30:00Z', null),
  ('94949494-9494-9494-9494-949494949404', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', 'Income Proof Declaration', 'https://example.com/docs/income-liam.pdf', 'pending', '2026-03-05T12:40:00Z', null),
  ('94949494-9494-9494-9494-949494949405', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', 'Medical Accommodation Certificate', 'https://example.com/docs/medical-benjamin.pdf', 'approved', '2026-03-06T08:45:00Z', null),
  ('94949494-9494-9494-9494-949494949406', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', 'Leave of Absence Request', 'https://example.com/docs/loa-lucas.pdf', 'denied', '2026-03-07T09:15:00Z', null),
  ('94949494-9494-9494-9494-949494949407', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa15', 'Sports Eligibility Form', 'https://example.com/docs/sports-james.pdf', 'approved', '2026-03-08T10:00:00Z', null),
  ('94949494-9494-9494-9494-949494949408', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa19', 'Graduation Intent Form', 'https://example.com/docs/graduation-daniel.pdf', 'pending', '2026-03-09T11:50:00Z', null)
on conflict (id) do update
set student_id = excluded.student_id,
    document_type = excluded.document_type,
    file_url = excluded.file_url,
    status = excluded.status,
    uploaded_at = excluded.uploaded_at;

insert into public.transfer_credits (
  id,
  student_id,
  source_institution,
  source_course_code,
  source_course_title,
  credits_attempted,
  credits_accepted,
  mapped_course_code,
  status,
  evaluator_notes,
  evaluated_at,
  user_id
)
values
  ('98989898-9898-9898-9898-989898989801', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', 'Northgate University', 'ACC-211', 'Managerial Accounting', 3, 3, 'BUS 220', 'applied', 'Applied to core accounting requirement.', '2026-03-03T10:15:00Z', null),
  ('98989898-9898-9898-9898-989898989802', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa14', 'Metro Institute of Technology', 'CS-150', 'Object Oriented Programming', 4, 3, 'CSE 101', 'approved', 'Transferred with 1 elective credit reduction.', '2026-03-04T08:20:00Z', null),
  ('98989898-9898-9898-9898-989898989803', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa16', 'Lakeview College', 'MATH-101', 'Applied Calculus', 3, 0, null, 'denied', 'Missing laboratory component.', '2026-03-05T12:00:00Z', null),
  ('98989898-9898-9898-9898-989898989804', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa19', 'Central State College', 'OS-240', 'Operating Systems Concepts', 3, null, null, 'pending', 'Syllabus under review by department chair.', null, null)
on conflict (id) do update
set student_id = excluded.student_id,
    source_institution = excluded.source_institution,
    source_course_code = excluded.source_course_code,
    source_course_title = excluded.source_course_title,
    credits_attempted = excluded.credits_attempted,
    credits_accepted = excluded.credits_accepted,
    mapped_course_code = excluded.mapped_course_code,
    status = excluded.status,
    evaluator_notes = excluded.evaluator_notes,
    evaluated_at = excluded.evaluated_at;

insert into public.academic_calendar_events (id, term_id, title, event_type, starts_on, ends_on, audience, description, user_id)
values
  ('97979797-9797-9797-9797-979797979701', '44444444-4444-4444-4444-444444444402', 'Fall Orientation Week', 'academic', '2026-08-24', '2026-08-29', 'students', 'Orientation sessions for incoming and transfer students.', null),
  ('97979797-9797-9797-9797-979797979702', '44444444-4444-4444-4444-444444444402', 'Course Withdrawal Deadline', 'deadline', '2026-10-09', '2026-10-09', 'students', 'Final day to withdraw without academic penalty.', null),
  ('97979797-9797-9797-9797-979797979703', '44444444-4444-4444-4444-444444444402', 'Veterans Day Holiday', 'holiday', '2026-11-11', '2026-11-11', 'all', 'No classes scheduled.', null),
  ('97979797-9797-9797-9797-979797979704', '44444444-4444-4444-4444-444444444401', 'Degree Audit Completion Window', 'other', '2026-03-25', '2026-03-29', 'students', 'Advisors and students finalize graduation planning audits.', null),
  ('97979797-9797-9797-9797-979797979705', '44444444-4444-4444-4444-444444444401', 'Financial Aid Appeals Deadline', 'financial', '2026-03-18', '2026-03-18', 'students', 'Last day to submit spring aid appeals.', null),
  ('97979797-9797-9797-9797-979797979706', '44444444-4444-4444-4444-444444444401', 'Faculty Compliance Training', 'other', '2026-04-03', '2026-04-03', 'faculty', 'Mandatory annual compliance certification workshop.', null)
on conflict (id) do update
set term_id = excluded.term_id,
    title = excluded.title,
    event_type = excluded.event_type,
    starts_on = excluded.starts_on,
    ends_on = excluded.ends_on,
    audience = excluded.audience,
    description = excluded.description;

insert into public.communications (id, recipient_student_id, sender_faculty_id, channel, subject, message, sent_at, user_id)
values
  ('95959595-9595-9595-9595-959595959501', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', '88888888-8888-8888-8888-888888888803', 'portal', 'Intervention Meeting Required', 'Please meet your advisor this week to discuss attendance recovery.', '2026-03-01T08:45:00Z', null),
  ('95959595-9595-9595-9595-959595959502', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa11', '88888888-8888-8888-8888-888888888802', 'email', 'Payment Plan Follow-up', 'Your tuition payment plan was updated. Confirm installment dates in the portal.', '2026-03-02T10:20:00Z', null),
  ('95959595-9595-9595-9595-959595959503', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa14', '88888888-8888-8888-8888-888888888804', 'sms', 'Transfer Credit Decision', 'Your transfer credit review has been approved for one core course.', '2026-03-02T15:10:00Z', null),
  ('95959595-9595-9595-9595-959595959504', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa16', '88888888-8888-8888-8888-888888888801', 'portal', 'Attendance Warning', 'Attendance has fallen below 60%. Please submit a recovery plan.', '2026-03-03T09:05:00Z', null),
  ('95959595-9595-9595-9595-959595959505', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', '88888888-8888-8888-8888-888888888803', 'email', 'Lab Session Availability', 'Additional lab slots were opened for ENG 202 this Friday.', '2026-03-03T11:42:00Z', null),
  ('95959595-9595-9595-9595-959595959506', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', '88888888-8888-8888-8888-888888888802', 'sms', 'Financial Aid Action Needed', 'Upload updated income statement before March 10 to avoid delay.', '2026-03-04T08:55:00Z', null),
  ('95959595-9595-9595-9595-959595959507', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa19', '88888888-8888-8888-8888-888888888804', 'portal', 'Graduation Audit Progress', 'You have completed 82% of degree requirements. Review your plan.', '2026-03-04T13:30:00Z', null),
  ('95959595-9595-9595-9595-959595959508', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa20', '88888888-8888-8888-8888-888888888801', 'email', 'Waitlist Status Update', 'You remain #2 on the CSE 101 waitlist. We will notify if a seat opens.', '2026-03-05T09:15:00Z', null)
on conflict (id) do update
set recipient_student_id = excluded.recipient_student_id,
    sender_faculty_id = excluded.sender_faculty_id,
    channel = excluded.channel,
    subject = excluded.subject,
    message = excluded.message,
    sent_at = excluded.sent_at;

insert into public.attendance_records (id, section_id, student_id, student_name, session_date, status, user_id)
values
  ('96969696-9696-9696-9696-969696969601', '99999999-9999-9999-9999-999999999902', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa02', 'Mia Johnson', '2026-03-03', 'present', null),
  ('96969696-9696-9696-9696-969696969602', '99999999-9999-9999-9999-999999999902', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa06', 'Isabella Brown', '2026-03-03', 'late', null),
  ('96969696-9696-9696-9696-969696969603', '99999999-9999-9999-9999-999999999902', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa10', 'Amelia Anderson', '2026-03-03', 'present', null),
  ('96969696-9696-9696-9696-969696969604', '91919191-9191-9191-9191-919191919104', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03', 'Noah Patel', '2026-03-04', 'absent', null),
  ('96969696-9696-9696-9696-969696969605', '91919191-9191-9191-9191-919191919104', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05', 'Liam Nguyen', '2026-03-04', 'absent', null),
  ('96969696-9696-9696-9696-969696969606', '91919191-9191-9191-9191-919191919104', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa09', 'Benjamin Wilson', '2026-03-04', 'late', null),
  ('96969696-9696-9696-9696-969696969607', '91919191-9191-9191-9191-919191919101', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa18', 'Evelyn Martin', '2026-03-04', 'present', null),
  ('96969696-9696-9696-9696-969696969608', '91919191-9191-9191-9191-919191919101', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa12', 'Harper Martinez', '2026-03-04', 'present', null),
  ('96969696-9696-9696-9696-969696969609', '91919191-9191-9191-9191-919191919103', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa15', 'James Jackson', '2026-03-05', 'excused', null),
  ('96969696-9696-9696-9696-969696969610', '99999999-9999-9999-9999-999999999903', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa17', 'Alexander Harris', '2026-03-05', 'present', null)
on conflict (id) do update
set section_id = excluded.section_id,
    student_id = excluded.student_id,
    student_name = excluded.student_name,
    session_date = excluded.session_date,
    status = excluded.status;

insert into public.audit_logs (id, entity_name, entity_id, action, changed_by, payload, user_id, created_at)
values
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a901', 'enrollments', '92929292-9292-9292-9292-929292929201', 'create_enrollment', 'system-seed', '{"status":"enrolled","source":"bulk_seed"}', null, '2026-01-12T10:30:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a902', 'enrollments', '92929292-9292-9292-9292-929292929209', 'create_enrollment', 'system-seed', '{"status":"waitlisted","source":"bulk_seed"}', null, '2026-01-17T12:20:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a903', 'grades', '93939393-9393-9393-9393-939393939302', 'submit_grade', 'system-seed', '{"letter_grade":"A"}', null, '2026-02-11T12:00:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a904', 'grades', '93939393-9393-9393-9393-939393939309', 'submit_grade', 'system-seed', '{"letter_grade":"F"}', null, '2026-02-20T14:05:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a905', 'attendance_records', '96969696-9696-9696-9696-969696969604', 'submit_attendance', 'system-seed', '{"status":"absent"}', null, '2026-03-04T09:00:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a906', 'financial_aid', 'dddddddd-dddd-dddd-dddd-dddddddddd11', 'update_financial_aid', 'system-seed', '{"status":"disbursed"}', null, '2026-02-02T11:00:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a907', 'financial_aid', 'dddddddd-dddd-dddd-dddd-dddddddddd12', 'update_financial_aid', 'system-seed', '{"status":"denied"}', null, '2026-02-05T11:00:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a908', 'documents', '94949494-9494-9494-9494-949494949403', 'update_document_status', 'system-seed', '{"status":"approved"}', null, '2026-03-04T11:35:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a909', 'documents', '94949494-9494-9494-9494-949494949406', 'update_document_status', 'system-seed', '{"status":"denied"}', null, '2026-03-07T09:18:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a910', 'transfer_credits', '98989898-9898-9898-9898-989898989801', 'evaluate_transfer_credit', 'system-seed', '{"status":"applied"}', null, '2026-03-03T10:15:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a911', 'transfer_credits', '98989898-9898-9898-9898-989898989804', 'evaluate_transfer_credit', 'system-seed', '{"status":"pending"}', null, '2026-03-06T10:15:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a912', 'sections', '91919191-9191-9191-9191-919191919101', 'apply_smart_schedule_suggestion', 'system-seed', '{"type":"conflict-resolution"}', null, '2026-03-08T09:00:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a913', 'sections', '91919191-9191-9191-9191-919191919104', 'apply_smart_schedule_suggestion', 'system-seed', '{"type":"capacity-expansion"}', null, '2026-03-08T10:30:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a914', 'exports', null, 'request_data_export', 'system-seed', '{"entity":"students"}', null, '2026-03-09T08:00:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a915', 'exports', null, 'request_data_export', 'system-seed', '{"entity":"financial_aid"}', null, '2026-03-09T08:05:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a916', 'communications', '95959595-9595-9595-9595-959595959506', 'create_communication', 'system-seed', '{"channel":"sms"}', null, '2026-03-04T08:55:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a917', 'communications', '95959595-9595-9595-9595-959595959507', 'create_communication', 'system-seed', '{"channel":"portal"}', null, '2026-03-04T13:30:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a918', 'academic_calendar_events', '97979797-9797-9797-9797-979797979704', 'create_calendar_event', 'system-seed', '{"event_type":"other"}', null, '2026-03-01T07:00:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a919', 'academic_calendar_events', '97979797-9797-9797-9797-979797979702', 'create_calendar_event', 'system-seed', '{"event_type":"deadline"}', null, '2026-03-01T07:05:00Z'),
  ('a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a920', 'waitlist', null, 'process_waitlist_enrollment', 'system-seed', '{"processed":3}', null, '2026-03-10T09:30:00Z')
on conflict (id) do update
set entity_name = excluded.entity_name,
    entity_id = excluded.entity_id,
    action = excluded.action,
    changed_by = excluded.changed_by,
    payload = excluded.payload,
    created_at = excluded.created_at;

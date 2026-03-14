-- Compact realistic seed refresh for dashboard and module testing.
-- Idempotent via marker cleanup + fixed upserts.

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

delete from public.enrollments where notes = 'realistic-seed-2026';
delete from public.grades where feedback = 'realistic-seed-2026';
delete from public.documents where file_url like 'https://example.com/seed/%';
delete from public.communications where subject like '[Seed] %';
delete from public.attendance_records where student_name like '%(Seed)%';
delete from public.audit_logs where changed_by = 'system-seed';
delete from public.transfer_credits where source_institution in ('Northgate University', 'Metro Institute of Technology', 'Lakeview College', 'Central State College');

with ranked_students as (
  select id, row_number() over (order by first_name, last_name) as rn
  from public.students
  limit 20
)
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
select
  gen_random_uuid(),
  id,
  '99999999-9999-9999-9999-999999999902',
  'CSE 220',
  'Database Systems',
  'Spring 2026',
  case when rn <= 10 then 'enrolled' else 'waitlisted' end,
  'realistic-seed-2026',
  timestamptz '2026-01-10 09:00:00+00' + ((rn - 1) * interval '8 minutes'),
  null
from ranked_students;

with ranked_students as (
  select id, row_number() over (order by first_name desc, last_name desc) as rn
  from public.students
  limit 20
)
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
select
  gen_random_uuid(),
  id,
  '91919191-9191-9191-9191-919191919104',
  'CSE 101',
  'Programming Fundamentals',
  'Spring 2026',
  case when rn <= 16 then 'enrolled' else 'waitlisted' end,
  'realistic-seed-2026',
  timestamptz '2026-01-14 10:00:00+00' + ((rn - 1) * interval '6 minutes'),
  null
from ranked_students;

with seed_enrolled as (
  select
    e.student_id,
    e.section_id,
    e.course_code,
    e.course_title,
    row_number() over (order by e.enrolled_at) as rn
  from public.enrollments e
  where e.notes = 'realistic-seed-2026'
    and e.status = 'enrolled'
  limit 14
)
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
select
  gen_random_uuid(),
  null,
  student_id,
  section_id,
  course_code,
  course_title,
  case
    when rn in (1, 8) then 'A'
    when rn in (2, 9) then 'A-'
    when rn in (3, 10) then 'B+'
    when rn in (4, 11) then 'B'
    when rn in (5, 12) then 'C+'
    when rn = 13 then 'D'
    else 'F'
  end,
  case
    when rn in (1, 8) then 4.0
    when rn in (2, 9) then 3.7
    when rn in (3, 10) then 3.3
    when rn in (4, 11) then 3.0
    when rn in (5, 12) then 2.3
    when rn = 13 then 1.0
    else 0.0
  end,
  'realistic-seed-2026',
  timestamptz '2026-02-20 12:00:00+00' + ((rn - 1) * interval '20 minutes'),
  null
from seed_enrolled;

with ranked_students as (
  select id, row_number() over (order by first_name, last_name) as rn
  from public.students
  limit 8
)
insert into public.documents (id, student_id, document_type, file_url, status, uploaded_at, user_id)
select
  gen_random_uuid(),
  id,
  case
    when rn = 1 then 'Residency Verification'
    when rn = 2 then 'Program Transfer Petition'
    when rn = 3 then 'Internship Approval Form'
    when rn = 4 then 'Income Proof Declaration'
    when rn = 5 then 'Medical Accommodation Certificate'
    when rn = 6 then 'Leave of Absence Request'
    when rn = 7 then 'Sports Eligibility Form'
    else 'Graduation Intent Form'
  end,
  'https://example.com/seed/document-' || rn || '.pdf',
  case when rn in (1, 4, 8) then 'pending' when rn in (2, 6) then 'denied' else 'approved' end,
  timestamptz '2026-03-01 09:00:00+00' + ((rn - 1) * interval '6 hours'),
  null
from ranked_students;

with ranked_students as (
  select id, row_number() over (order by first_name desc, last_name desc) as rn
  from public.students
  limit 8
)
insert into public.communications (
  id,
  recipient_student_id,
  sender_faculty_id,
  channel,
  subject,
  message,
  sent_at,
  user_id
)
select
  gen_random_uuid(),
  id,
  case
    when rn % 2 = 0 then '88888888-8888-8888-8888-888888888802'::uuid
    else '88888888-8888-8888-8888-888888888803'::uuid
  end,
  case when rn % 3 = 0 then 'sms' when rn % 3 = 1 then 'email' else 'portal' end,
  '[Seed] Student Support Update ' || rn,
  'Automated sample communication for advisor follow-up and intervention workflow.',
  timestamptz '2026-03-02 08:00:00+00' + ((rn - 1) * interval '90 minutes'),
  null
from ranked_students;

with attendance_students as (
  select
    e.student_id,
    s.first_name,
    s.last_name,
    row_number() over (order by e.enrolled_at) as rn
  from public.enrollments e
  join public.students s on s.id = e.student_id
  where e.notes = 'realistic-seed-2026'
    and e.section_id = '91919191-9191-9191-9191-919191919104'
    and e.status = 'enrolled'
  limit 10
)
insert into public.attendance_records (id, section_id, student_id, student_name, session_date, status, user_id)
select
  gen_random_uuid(),
  '91919191-9191-9191-9191-919191919104',
  student_id,
  first_name || ' ' || last_name || ' (Seed)',
  date '2026-03-03' + ((rn - 1) % 3),
  case when rn in (1, 4, 7) then 'absent' when rn in (2, 5, 8) then 'late' else 'present' end,
  null
from attendance_students;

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
select gen_random_uuid(), id, inst, code, title, attempted, accepted, mapped, status, notes, evaluated_at, null
from (
  select
    s.id,
    case rn
      when 1 then 'Northgate University'
      when 2 then 'Metro Institute of Technology'
      when 3 then 'Lakeview College'
      else 'Central State College'
    end as inst,
    case rn
      when 1 then 'ACC-211'
      when 2 then 'CS-150'
      when 3 then 'MATH-101'
      else 'OS-240'
    end as code,
    case rn
      when 1 then 'Managerial Accounting'
      when 2 then 'Object Oriented Programming'
      when 3 then 'Applied Calculus'
      else 'Operating Systems Concepts'
    end as title,
    3.0 as attempted,
    case rn when 1 then 3.0 when 2 then 3.0 when 3 then 0.0 else null end as accepted,
    case rn when 1 then 'BUS 220' when 2 then 'CSE 101' else null end as mapped,
    case rn when 1 then 'applied' when 2 then 'approved' when 3 then 'denied' else 'pending' end as status,
    case rn
      when 1 then 'Applied to core accounting requirement.'
      when 2 then 'Transferred with one elective credit reduction.'
      when 3 then 'Missing laboratory component.'
      else 'Syllabus under review by department chair.'
    end as notes,
    case when rn in (1, 2, 3) then timestamptz '2026-03-03 10:00:00+00' + ((rn - 1) * interval '1 day') else null end as evaluated_at
  from (
    select id, row_number() over (order by first_name, last_name) as rn
    from public.students
    limit 4
  ) s
) seed_rows;

insert into public.academic_calendar_events (id, term_id, title, event_type, starts_on, ends_on, audience, description, user_id)
values
  ('97979797-9797-9797-9797-979797979701', '44444444-4444-4444-4444-444444444402', 'Fall Orientation Week', 'academic', '2026-08-24', '2026-08-29', 'students', 'Orientation sessions for incoming and transfer students.', null),
  ('97979797-9797-9797-9797-979797979702', '44444444-4444-4444-4444-444444444402', 'Course Withdrawal Deadline', 'deadline', '2026-10-09', '2026-10-09', 'students', 'Final day to withdraw without academic penalty.', null),
  ('97979797-9797-9797-9797-979797979703', '44444444-4444-4444-4444-444444444402', 'Veterans Day Holiday', 'holiday', '2026-11-11', '2026-11-11', 'all', 'No classes scheduled.', null),
  ('97979797-9797-9797-9797-979797979704', '44444444-4444-4444-4444-444444444401', 'Degree Audit Completion Window', 'other', '2026-03-25', '2026-03-29', 'students', 'Advisors and students finalize graduation planning audits.', null)
on conflict (id) do update
set term_id = excluded.term_id,
    title = excluded.title,
    event_type = excluded.event_type,
    starts_on = excluded.starts_on,
    ends_on = excluded.ends_on,
    audience = excluded.audience,
    description = excluded.description;

insert into public.audit_logs (id, entity_name, entity_id, action, changed_by, payload, user_id, created_at)
select
  gen_random_uuid(),
  'enrollments',
  e.id,
  'create_enrollment',
  'system-seed',
  jsonb_build_object('status', e.status, 'source', 'realistic-seed-2026'),
  null,
  e.enrolled_at
from public.enrollments e
where e.notes = 'realistic-seed-2026'
limit 20;

insert into public.audit_logs (id, entity_name, entity_id, action, changed_by, payload, user_id, created_at)
select
  gen_random_uuid(),
  'documents',
  d.id,
  'update_document_status',
  'system-seed',
  jsonb_build_object('status', d.status),
  null,
  d.uploaded_at
from public.documents d
where d.file_url like 'https://example.com/seed/%'
limit 8;

update public.sections
set seats_available = case
  when id = '99999999-9999-9999-9999-999999999902' then 0
  when id = '91919191-9191-9191-9191-919191919104' then 0
  when id = '91919191-9191-9191-9191-919191919102' then 22
  else seats_available
end
where id in (
  '99999999-9999-9999-9999-999999999902',
  '91919191-9191-9191-9191-919191919104',
  '91919191-9191-9191-9191-919191919102'
);

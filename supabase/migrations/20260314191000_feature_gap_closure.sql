create table if not exists public.academic_calendar_events (
  id uuid primary key default gen_random_uuid(),
  term_id uuid references public.terms(id) on delete set null,
  title text not null,
  event_type text not null,
  starts_on date not null,
  ends_on date,
  audience text,
  description text,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.transfer_credits (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  source_institution text not null,
  source_course_code text not null,
  source_course_title text,
  credits_attempted numeric(4,1) not null,
  credits_accepted numeric(4,1),
  mapped_course_code text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'denied', 'applied')),
  evaluator_notes text,
  evaluated_at timestamptz,
  user_id uuid,
  created_at timestamptz not null default now()
);

create index if not exists idx_calendar_events_term_id on public.academic_calendar_events(term_id);
create index if not exists idx_calendar_events_starts_on on public.academic_calendar_events(starts_on);
create index if not exists idx_transfer_credits_student_id on public.transfer_credits(student_id);
create index if not exists idx_transfer_credits_status on public.transfer_credits(status);

alter table public.academic_calendar_events enable row level security;
alter table public.transfer_credits enable row level security;

drop policy if exists authenticated_read on public.academic_calendar_events;
create policy authenticated_read on public.academic_calendar_events
for select to authenticated
using (true);

drop policy if exists owner_or_admin_insert on public.academic_calendar_events;
create policy owner_or_admin_insert on public.academic_calendar_events
for insert to authenticated
with check (user_id is null or auth.uid() = user_id or public.is_admin());

drop policy if exists owner_or_admin_update on public.academic_calendar_events;
create policy owner_or_admin_update on public.academic_calendar_events
for update to authenticated
using (user_id is null or auth.uid() = user_id or public.is_admin())
with check (user_id is null or auth.uid() = user_id or public.is_admin());

drop policy if exists owner_or_admin_delete on public.academic_calendar_events;
create policy owner_or_admin_delete on public.academic_calendar_events
for delete to authenticated
using (user_id is null or auth.uid() = user_id or public.is_admin());

drop policy if exists authenticated_read on public.transfer_credits;
create policy authenticated_read on public.transfer_credits
for select to authenticated
using (true);

drop policy if exists owner_or_admin_insert on public.transfer_credits;
create policy owner_or_admin_insert on public.transfer_credits
for insert to authenticated
with check (user_id is null or auth.uid() = user_id or public.is_admin());

drop policy if exists owner_or_admin_update on public.transfer_credits;
create policy owner_or_admin_update on public.transfer_credits
for update to authenticated
using (user_id is null or auth.uid() = user_id or public.is_admin())
with check (user_id is null or auth.uid() = user_id or public.is_admin());

drop policy if exists owner_or_admin_delete on public.transfer_credits;
create policy owner_or_admin_delete on public.transfer_credits
for delete to authenticated
using (user_id is null or auth.uid() = user_id or public.is_admin());

insert into public.academic_calendar_events (id, term_id, title, event_type, starts_on, ends_on, audience, description, user_id)
values
  ('17171717-1717-1717-1717-171717171701', '44444444-4444-4444-4444-444444444401', 'Add/Drop Deadline', 'registration', '2026-01-30', '2026-01-30', 'all', 'Last date to add or drop Spring courses without penalty.', null),
  ('17171717-1717-1717-1717-171717171702', '44444444-4444-4444-4444-444444444401', 'Midterm Exam Window', 'academic', '2026-03-16', '2026-03-21', 'students', 'Midterm examinations for Spring term.', null),
  ('17171717-1717-1717-1717-171717171703', '44444444-4444-4444-4444-444444444401', 'Financial Aid Disbursement', 'financial', '2026-02-05', '2026-02-06', 'students', 'Approved aid will be posted to student ledgers.', null),
  ('17171717-1717-1717-1717-171717171704', '44444444-4444-4444-4444-444444444401', 'Final Exams', 'academic', '2026-05-01', '2026-05-08', 'students', 'Final assessment period for Spring 2026.', null)
on conflict (id) do update
set title = excluded.title,
    event_type = excluded.event_type,
    starts_on = excluded.starts_on,
    ends_on = excluded.ends_on,
    audience = excluded.audience,
    description = excluded.description;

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
  (
    '18181818-1818-1818-1818-181818181801',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa01',
    'Westlake Community College',
    'CS-201',
    'Discrete Mathematics',
    3,
    null,
    null,
    'pending',
    'Awaiting transcript verification.',
    null,
    null
  ),
  (
    '18181818-1818-1818-1818-181818181802',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa03',
    'Riverbend Technical Institute',
    'EE-140',
    'Intro to Circuits',
    4,
    3,
    'ENG 250',
    'approved',
    '1 lab credit not transferable.',
    now() - interval '10 days',
    null
  ),
  (
    '18181818-1818-1818-1818-181818181803',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaa05',
    'Lakeshore University',
    'BUS-102',
    'Business Communication',
    3,
    0,
    null,
    'denied',
    'Syllabus mismatch with equivalent requirement.',
    now() - interval '5 days',
    null
  )
on conflict (id) do update
set source_institution = excluded.source_institution,
    source_course_code = excluded.source_course_code,
    source_course_title = excluded.source_course_title,
    credits_attempted = excluded.credits_attempted,
    credits_accepted = excluded.credits_accepted,
    mapped_course_code = excluded.mapped_course_code,
    status = excluded.status,
    evaluator_notes = excluded.evaluator_notes,
    evaluated_at = excluded.evaluated_at;

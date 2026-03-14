create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  user_id uuid not null,
  full_name text not null,
  email text not null,
  role text not null check (role in ('student', 'faculty', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (email)
);

create or replace function public.current_user_role()
returns text
language sql
stable
as $$
  select coalesce((select role from public.profiles where id = auth.uid()), 'student');
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select public.current_user_role() = 'admin';
$$;

create table if not exists public.institutions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  country text,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid references public.institutions(id) on delete set null,
  name text not null,
  code text not null unique,
  description text,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  department_id uuid references public.departments(id) on delete set null,
  name text not null,
  degree_level text,
  duration_years int,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.terms (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  start_date date,
  end_date date,
  status text,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.buildings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  building_id uuid references public.buildings(id) on delete set null,
  name text,
  room_number text,
  capacity int,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  first_name text not null,
  last_name text not null,
  email text not null unique,
  program text,
  gpa numeric(3,2) default 0,
  academic_standing text,
  risk_level text default 'on-track',
  attendance_rate numeric(5,2),
  risk_note text,
  created_at timestamptz not null default now()
);

create table if not exists public.faculty (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  first_name text not null,
  last_name text not null,
  email text not null unique,
  department_id uuid references public.departments(id) on delete set null,
  title text,
  created_at timestamptz not null default now()
);

create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  first_name text not null,
  last_name text not null,
  email text not null unique,
  department_id uuid references public.departments(id) on delete set null,
  position text,
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  department_id uuid references public.departments(id) on delete set null,
  term_id uuid references public.terms(id) on delete set null,
  course_code text not null unique,
  title text not null,
  credits int not null,
  capacity int default 40,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.sections (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.courses(id) on delete set null,
  faculty_id uuid references public.faculty(id) on delete set null,
  room_id uuid references public.rooms(id) on delete set null,
  section_code text not null,
  schedule text,
  mode text,
  seats_available int,
  course_code text,
  course_title text,
  term_name text,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  section_id uuid references public.sections(id) on delete set null,
  course_code text,
  course_title text,
  term_name text,
  status text not null,
  notes text,
  enrolled_at timestamptz not null default now(),
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.grades (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid references public.enrollments(id) on delete set null,
  student_id uuid references public.students(id) on delete set null,
  section_id uuid references public.sections(id) on delete set null,
  course_code text,
  course_title text,
  letter_grade text,
  grade_points numeric(3,2),
  feedback text,
  graded_at timestamptz,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.requirements (
  id uuid primary key default gen_random_uuid(),
  program_id uuid references public.programs(id) on delete set null,
  course_id uuid references public.courses(id) on delete set null,
  requirement_type text,
  min_grade text,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.transcripts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  term_id uuid references public.terms(id) on delete set null,
  gpa_earned numeric(3,2),
  credits_earned int,
  honors text,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  description text,
  amount numeric(12,2) not null,
  status text not null,
  due_date date,
  paid_at timestamptz,
  method text,
  reference text,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.financial_aid (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  aid_type text,
  amount numeric(12,2),
  status text,
  awarded_on date,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  document_type text,
  file_url text,
  status text,
  uploaded_at timestamptz,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.communications (
  id uuid primary key default gen_random_uuid(),
  recipient_student_id uuid references public.students(id) on delete set null,
  sender_faculty_id uuid references public.faculty(id) on delete set null,
  channel text,
  subject text,
  message text,
  sent_at timestamptz,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  entity_name text,
  entity_id uuid,
  action text,
  changed_by text,
  payload jsonb,
  user_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  section_id uuid references public.sections(id) on delete set null,
  student_id uuid references public.students(id) on delete set null,
  student_name text,
  session_date date,
  status text,
  user_id uuid,
  created_at timestamptz not null default now()
);

create index if not exists idx_students_user_id on public.students(user_id);
create index if not exists idx_faculty_user_id on public.faculty(user_id);
create index if not exists idx_enrollments_user_id on public.enrollments(user_id);
create index if not exists idx_enrollments_student_id on public.enrollments(student_id);
create index if not exists idx_grades_user_id on public.grades(user_id);
create index if not exists idx_payments_user_id on public.payments(user_id);
create index if not exists idx_financial_aid_user_id on public.financial_aid(user_id);
create index if not exists idx_attendance_records_user_id on public.attendance_records(user_id);

alter table public.profiles enable row level security;

drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
for select to authenticated
using (id = auth.uid() or public.is_admin());

drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles
for insert to authenticated
with check (id = auth.uid() and user_id = auth.uid());

drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles
for update to authenticated
using (id = auth.uid() or public.is_admin())
with check (id = auth.uid() or public.is_admin());

drop policy if exists profiles_delete on public.profiles;
create policy profiles_delete on public.profiles
for delete to authenticated
using (public.is_admin());

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'institutions',
    'departments',
    'programs',
    'terms',
    'rooms',
    'buildings',
    'students',
    'faculty',
    'staff',
    'courses',
    'sections',
    'enrollments',
    'grades',
    'requirements',
    'transcripts',
    'payments',
    'financial_aid',
    'documents',
    'communications',
    'audit_logs',
    'attendance_records'
  ]
  loop
    execute format('alter table public.%I enable row level security;', table_name);

    execute format('drop policy if exists authenticated_read on public.%I;', table_name);
    execute format(
      'create policy authenticated_read on public.%I for select to authenticated using (true);',
      table_name
    );

    execute format('drop policy if exists owner_or_admin_insert on public.%I;', table_name);
    execute format(
      'create policy owner_or_admin_insert on public.%I for insert to authenticated with check (user_id is null or auth.uid() = user_id or public.is_admin());',
      table_name
    );

    execute format('drop policy if exists owner_or_admin_update on public.%I;', table_name);
    execute format(
      'create policy owner_or_admin_update on public.%I for update to authenticated using (user_id is null or auth.uid() = user_id or public.is_admin()) with check (user_id is null or auth.uid() = user_id or public.is_admin());',
      table_name
    );

    execute format('drop policy if exists owner_or_admin_delete on public.%I;', table_name);
    execute format(
      'create policy owner_or_admin_delete on public.%I for delete to authenticated using (user_id is null or auth.uid() = user_id or public.is_admin());',
      table_name
    );
  end loop;
end
$$;

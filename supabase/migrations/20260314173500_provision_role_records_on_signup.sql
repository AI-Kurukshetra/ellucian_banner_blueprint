create or replace function public.provision_role_record_from_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  safe_role text;
  safe_email text;
  safe_full_name text;
  safe_first_name text;
  safe_last_name text;
begin
  safe_role := case
    when new.raw_user_meta_data ->> 'role' in ('student', 'faculty', 'admin')
      then new.raw_user_meta_data ->> 'role'
    else 'student'
  end;

  safe_email := coalesce(new.email, concat(new.id::text, '@local.invalid'));
  safe_full_name := coalesce(
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    split_part(safe_email, '@', 1),
    'Campus User'
  );
  safe_first_name := split_part(trim(safe_full_name), ' ', 1);
  safe_last_name := nullif(trim(substring(trim(safe_full_name) from char_length(safe_first_name) + 1)), '');

  if safe_last_name is null then
    safe_last_name := 'User';
  end if;

  if safe_role = 'faculty' then
    insert into public.faculty (user_id, first_name, last_name, email, title)
    values (new.id, safe_first_name, safe_last_name, safe_email, 'Faculty Member')
    on conflict (email) do update
      set user_id = excluded.user_id,
          first_name = excluded.first_name,
          last_name = excluded.last_name;
  elsif safe_role = 'admin' then
    insert into public.staff (user_id, first_name, last_name, email, position)
    values (new.id, safe_first_name, safe_last_name, safe_email, 'Administrator')
    on conflict (email) do update
      set user_id = excluded.user_id,
          first_name = excluded.first_name,
          last_name = excluded.last_name;
  else
    insert into public.students (user_id, first_name, last_name, email, program, academic_standing, risk_level, attendance_rate)
    values (new.id, safe_first_name, safe_last_name, safe_email, 'Undeclared', 'Good', 'on-track', 100)
    on conflict (email) do update
      set user_id = excluded.user_id,
          first_name = excluded.first_name,
          last_name = excluded.last_name;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_provision_role_record on auth.users;
create trigger on_auth_user_created_provision_role_record
  after insert on auth.users
  for each row execute function public.provision_role_record_from_auth_user();

do $$
declare
  auth_user record;
  safe_role text;
  safe_email text;
  safe_full_name text;
  safe_first_name text;
  safe_last_name text;
begin
  for auth_user in
    select id, email, raw_user_meta_data
    from auth.users
  loop
    safe_role := case
      when auth_user.raw_user_meta_data ->> 'role' in ('student', 'faculty', 'admin')
        then auth_user.raw_user_meta_data ->> 'role'
      else 'student'
    end;

    safe_email := coalesce(auth_user.email, concat(auth_user.id::text, '@local.invalid'));
    safe_full_name := coalesce(
      nullif(auth_user.raw_user_meta_data ->> 'full_name', ''),
      split_part(safe_email, '@', 1),
      'Campus User'
    );
    safe_first_name := split_part(trim(safe_full_name), ' ', 1);
    safe_last_name := nullif(trim(substring(trim(safe_full_name) from char_length(safe_first_name) + 1)), '');

    if safe_last_name is null then
      safe_last_name := 'User';
    end if;

    if safe_role = 'faculty' then
      insert into public.faculty (user_id, first_name, last_name, email, title)
      values (auth_user.id, safe_first_name, safe_last_name, safe_email, 'Faculty Member')
      on conflict (email) do update
        set user_id = excluded.user_id,
            first_name = excluded.first_name,
            last_name = excluded.last_name;
    elsif safe_role = 'admin' then
      insert into public.staff (user_id, first_name, last_name, email, position)
      values (auth_user.id, safe_first_name, safe_last_name, safe_email, 'Administrator')
      on conflict (email) do update
        set user_id = excluded.user_id,
            first_name = excluded.first_name,
            last_name = excluded.last_name;
    else
      insert into public.students (user_id, first_name, last_name, email, program, academic_standing, risk_level, attendance_rate)
      values (auth_user.id, safe_first_name, safe_last_name, safe_email, 'Undeclared', 'Good', 'on-track', 100)
      on conflict (email) do update
        set user_id = excluded.user_id,
            first_name = excluded.first_name,
            last_name = excluded.last_name;
    end if;
  end loop;
end
$$;

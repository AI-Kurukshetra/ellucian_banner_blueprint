create or replace function public.handle_new_user_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  safe_role text;
begin
  safe_role := case
    when new.raw_user_meta_data ->> 'role' in ('student', 'faculty', 'admin')
      then new.raw_user_meta_data ->> 'role'
    else 'student'
  end;

  insert into public.profiles (id, user_id, full_name, email, role)
  values (
    new.id,
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), split_part(coalesce(new.email, ''), '@', 1), 'User'),
    coalesce(new.email, concat(new.id::text, '@local.invalid')),
    safe_role
  )
  on conflict (id) do update
    set user_id = excluded.user_id,
        full_name = excluded.full_name,
        email = excluded.email,
        role = excluded.role,
        updated_at = now();

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_create_profile on auth.users;
create trigger on_auth_user_created_create_profile
  after insert on auth.users
  for each row execute function public.handle_new_user_profile();

insert into public.profiles (id, user_id, full_name, email, role)
select
  u.id,
  u.id,
  coalesce(nullif(u.raw_user_meta_data ->> 'full_name', ''), split_part(coalesce(u.email, ''), '@', 1), 'User'),
  coalesce(u.email, concat(u.id::text, '@local.invalid')),
  case
    when u.raw_user_meta_data ->> 'role' in ('student', 'faculty', 'admin')
      then u.raw_user_meta_data ->> 'role'
    else 'student'
  end
from auth.users u
left join public.profiles p on p.id = u.id
where p.id is null
on conflict (id) do nothing;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'documents_status_check'
  ) then
    alter table public.documents
      add constraint documents_status_check
      check (status in ('pending', 'approved', 'denied'));
  end if;
end
$$;

drop policy if exists owner_or_admin_update on public.documents;
create policy documents_admin_update on public.documents
for update to authenticated
using (public.is_admin())
with check (public.is_admin());

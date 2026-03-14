drop policy if exists documents_admin_update on public.documents;

create policy documents_admin_update on public.documents
for update to authenticated
using (
  exists (
    select 1
    from public.staff s
    where s.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.staff s
    where s.user_id = auth.uid()
  )
);

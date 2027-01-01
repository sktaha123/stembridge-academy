-- Enquiries and messages from the public site; shown to admins in the portal.
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('contact','message','personalized','homeschool','competitive','counselling','program')),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  phone text check (phone is null or char_length(phone) <= 30),
  country text check (country is null or char_length(country) <= 80),
  program text check (program is null or char_length(program) <= 120),
  message text check (message is null or char_length(message) <= 5000),
  details jsonb not null default '{}'::jsonb check (pg_column_size(details) <= 20000),
  status text not null default 'new' check (status in ('new','open','waiting','closed')),
  user_id uuid references auth.users(id) on delete set null,
  admin_note text
);
create index enquiries_created_at_idx on public.enquiries (created_at desc);
create index enquiries_user_id_idx on public.enquiries (user_id);
alter table public.enquiries enable row level security;
create policy "anyone can send an enquiry" on public.enquiries
  for insert to anon, authenticated
  with check (status = 'new' and admin_note is null and (user_id is null or user_id = (select auth.uid())));
create policy "owner or admin can read" on public.enquiries
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "admin can update" on public.enquiries
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
revoke all on public.enquiries from anon, authenticated;
grant insert (kind, name, email, phone, country, program, message, details, user_id) on public.enquiries to anon, authenticated;
grant select on public.enquiries to authenticated;
grant update (status, admin_note) on public.enquiries to authenticated;

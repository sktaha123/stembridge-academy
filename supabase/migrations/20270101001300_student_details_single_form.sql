-- Signed-in users could not read their own profile row (SELECT grant was missing), so the Profile page loaded empty.
grant select on public.profiles to authenticated;
grant update (full_name, phone, location) on public.profiles to authenticated;

-- Student details now include city and country, and the parent can edit their own student.
alter table public.students add column if not exists city text check (city is null or char_length(city) <= 80);
alter table public.students add column if not exists country text check (country is null or char_length(country) <= 80);

drop policy if exists "parent updates own student" on public.students;
create policy "parent updates own student" on public.students for update to authenticated
  using (parent_id = (select auth.uid())) with check (parent_id = (select auth.uid()));

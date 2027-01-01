-- One account = one student. The student is created at sign-up from the registration form.
create unique index if not exists students_one_per_parent on public.students (parent_id);

drop policy if exists "parent manages own students" on public.students;
create policy "parent reads own student" on public.students for select to authenticated
  using (parent_id = (select auth.uid()) or (select public.is_admin()));
-- Accounts created before this change may add their single student once (the unique index stops a second).
create policy "parent adds their one student" on public.students for insert to authenticated
  with check (parent_id = (select auth.uid()));
create policy "admin manages students" on public.students for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path to '' as $$
declare sname text := nullif(trim(new.raw_user_meta_data ->> 'student_name'), '');
begin
  insert into public.profiles (id, full_name, email, phone, location)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    new.email,
    nullif(trim(new.raw_user_meta_data ->> 'phone'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'location'), '')
  );
  if sname is not null then
    insert into public.students (parent_id, full_name, grade, school_board)
    values (
      new.id,
      left(sname, 120),
      left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'student_grade'), ''), 'Not set'), 40),
      left(nullif(trim(new.raw_user_meta_data ->> 'school_board'), ''), 80)
    );
  end if;
  return new;
end;
$$;

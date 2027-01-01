-- Classes per subject per month (used to show class-count calculations) and slot capacity.
-- seats = slots for the whole program; subject_seats = slots per subject, e.g. {"Mathematics":13,"Science":13}.
alter table public.batches
  add column if not exists classes_per_subject int check (classes_per_subject is null or classes_per_subject between 1 and 60),
  add column if not exists subject_seats jsonb not null default '{}'::jsonb;

update public.batches set classes_per_subject = 11, seats = null, subject_seats = '{"Mathematics":13,"Science":13}' where program_slug = 'foundation';
update public.batches set classes_per_subject = 11, seats = 12, subject_seats = '{}', note_inr = '11 classes per month per subject' where program_slug = 'advanced';
update public.batches set seats = 9 where program_slug = 'competitive-exams';
insert into public.batches (program_slug, name, audience, schedule, registration_open, enquiry_only, sort, subjects, max_subjects, seats)
select 'personalized', 'Personalised 1:1 classes', 'Grade 4 to university', 'By arrangement', true, true, 40, '{}', 0, 6
where not exists (select 1 from public.batches where program_slug = 'personalized');

-- Slots taken = students with a confirmed (paid) enrolment. Opening the form or starting checkout takes nothing.
create or replace function public.batch_availability()
returns table (batch_id uuid, subject text, taken int)
language sql stable security definer set search_path = '' as $$
  select e.batch_id, null::text, count(distinct e.student_id)::int
    from public.enrolments e where e.status = 'paid' group by e.batch_id
  union all
  select e.batch_id, s.subject, count(distinct e.student_id)::int
    from public.enrolments e cross join lateral unnest(e.subjects) as s(subject)
    where e.status = 'paid' group by e.batch_id, s.subject;
$$;
revoke all on function public.batch_availability() from public;
grant execute on function public.batch_availability() to anon, authenticated, service_role;

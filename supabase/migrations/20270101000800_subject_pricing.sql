-- Subject-based, region-specific pricing. Prices are indexed by how many subjects are chosen:
-- price_inr[1] = one subject, price_inr[2] = two subjects (combo). Indian and international prices are set separately.
alter table public.batches
  add column if not exists subjects text[] not null default '{}',
  add column if not exists max_subjects int not null default 1 check (max_subjects between 0 and 6),
  add column if not exists price_inr numeric(10,2)[],
  add column if not exists price_usd numeric(10,2)[],
  add column if not exists unit_inr text not null default 'month' check (char_length(unit_inr) <= 60),
  add column if not exists unit_usd text not null default 'month' check (char_length(unit_usd) <= 60),
  add column if not exists note_inr text check (note_inr is null or char_length(note_inr) <= 200),
  add column if not exists note_usd text check (note_usd is null or char_length(note_usd) <= 200),
  add column if not exists india_only boolean not null default false,
  add column if not exists enquiry_only boolean not null default false;

alter table public.enrolments add column if not exists subjects text[] not null default '{}';

-- Monthly plans are paid month by month, so a student can have several paid enrolments in one batch.
-- (The order function no longer blocks a second payment for the same batch.)

update public.batches set
  subjects = '{Mathematics,Science}', max_subjects = 2,
  price_inr = '{1700,3000}', price_usd = '{250,450}', unit_inr = 'month', unit_usd = 'month',
  note_inr = '11 classes per month per subject', note_usd = '11 classes per month per subject'
where program_slug = 'foundation';

update public.batches set
  subjects = '{Mathematics,Physics,Chemistry,Biology}', max_subjects = 2,
  price_inr = '{2000,3500}', price_usd = '{275,500}', unit_inr = 'month', unit_usd = 'month',
  note_inr = null, note_usd = '11 classes per month per subject, at $25 per hour'
where program_slug = 'advanced';

update public.batches set
  name = 'NEET Revision Batch', subjects = '{Biology,Chemistry}', max_subjects = 2,
  price_inr = '{3000,5000}', price_usd = null, india_only = true, unit_inr = 'month',
  note_inr = '3 classes per week per subject, about 12 classes a month'
where program_slug = 'competitive-exams';

insert into public.batches (program_slug, name, audience, schedule, registration_open, enquiry_only, sort, subjects, max_subjects, price_inr, price_usd, unit_inr, unit_usd, note_inr, note_usd)
select 'academic-counselling', 'One-to-one session with Maria Shaikh', 'Students and parents', 'By appointment', true, true, 50, '{}', 0,
  '{700}', '{40}', 'hour', 'session (45–60 minutes)', 'Private online session with the founder', 'Private online session with the founder'
where not exists (select 1 from public.batches where program_slug = 'academic-counselling');
update public.batches set schedule = null where program_slug = 'advanced';
update public.batches set schedule = '3 live classes a week per subject' where program_slug = 'competitive-exams';

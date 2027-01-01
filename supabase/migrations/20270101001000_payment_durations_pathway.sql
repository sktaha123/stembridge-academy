-- Payment durations (e.g. pay for 1, 3 or 5 months at once; no discount: total = monthly fee x months)
-- and the Advanced four-subject pathway (10 months in two phases of two subjects, at the two-subject monthly price).
alter table public.batches
  add column if not exists durations int[] not null default '{1}',
  add column if not exists program_months int check (program_months is null or program_months between 1 and 36),
  add column if not exists pathway boolean not null default false,
  add column if not exists pathway_months int check (pathway_months is null or pathway_months between 2 and 36);
alter table public.enrolments
  add column if not exists months int not null default 1 check (months between 1 and 36),
  add column if not exists pathway boolean not null default false,
  add column if not exists phase1 text[] not null default '{}',
  add column if not exists phase2 text[] not null default '{}';
update public.batches set durations = '{1,3,5}', program_months = 5 where program_slug = 'foundation';
update public.batches set durations = '{1,3,5}', program_months = 5, pathway = true, pathway_months = 10 where program_slug = 'advanced';
update public.batches set durations = '{1}' where program_slug in ('competitive-exams', 'academic-counselling');

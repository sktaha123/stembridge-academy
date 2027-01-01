-- Monthly plans: each paid month is its own enrolment row, so several paid rows per student and batch are allowed.
drop index if exists public.enrolments_one_active;

alter table public.announcements add column if not exists emailed_at timestamptz, add column if not exists emailed_count int;

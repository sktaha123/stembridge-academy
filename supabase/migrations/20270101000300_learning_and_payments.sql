-- Students, batches, enrolments, payments and the parent/admin portal data.
-- Money is written only by Edge Functions (service role); parents can read their own rows.

-- ---------- students (children under a parent account) ----------
create table public.students (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 1 and 120),
  grade text not null check (char_length(grade) between 1 and 40),
  school_board text check (school_board is null or char_length(school_board) <= 80),
  created_at timestamptz not null default now()
);
create index students_parent_idx on public.students (parent_id);
alter table public.students enable row level security;
create policy "parent manages own students" on public.students for all to authenticated
  using (parent_id = (select auth.uid()) or (select public.is_admin()))
  with check (parent_id = (select auth.uid()) or (select public.is_admin()));
grant select, insert, update, delete on public.students to authenticated;

-- ---------- batches (a run of a program; fee set by admin) ----------
create table public.batches (
  id uuid primary key default gen_random_uuid(),
  program_slug text not null check (program_slug in ('foundation','advanced','personalized','competitive-exams','academic-counselling')),
  name text not null check (char_length(name) between 1 and 120),
  audience text check (audience is null or char_length(audience) <= 80),
  schedule text check (schedule is null or char_length(schedule) <= 200),
  start_date date,
  seats int check (seats is null or seats between 1 and 500),
  fee_inr numeric(10,2) check (fee_inr is null or fee_inr between 1 and 1000000),
  registration_open boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.batches enable row level security;
create policy "anyone reads batches" on public.batches for select to anon, authenticated using (true);
create policy "admin writes batches" on public.batches for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
grant select on public.batches to anon, authenticated;
grant insert, update, delete on public.batches to authenticated;

-- ---------- enrolments and payments (written by Edge Functions) ----------
create sequence public.receipt_seq start 1;

create table public.enrolments (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references auth.users(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  batch_id uuid not null references public.batches(id) on delete restrict,
  status text not null default 'pending' check (status in ('pending','paid','cancelled','refunded')),
  amount_inr numeric(10,2) not null,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index enrolments_parent_idx on public.enrolments (parent_id);
create index enrolments_batch_idx on public.enrolments (batch_id);
create unique index enrolments_one_active on public.enrolments (student_id, batch_id) where status = 'paid';
alter table public.enrolments enable row level security;
create policy "parent reads own enrolments" on public.enrolments for select to authenticated
  using (parent_id = (select auth.uid()) or (select public.is_admin()));
create policy "admin updates enrolments" on public.enrolments for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
grant select on public.enrolments to authenticated;
grant update (status) on public.enrolments to authenticated;

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  enrolment_id uuid not null references public.enrolments(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  razorpay_order_id text not null unique,
  razorpay_payment_id text unique,
  amount_inr numeric(10,2) not null,
  status text not null default 'created' check (status in ('created','paid','failed','refunded')),
  method text,
  receipt_no text unique,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index payments_parent_idx on public.payments (parent_id);
alter table public.payments enable row level security;
create policy "parent reads own payments" on public.payments for select to authenticated
  using (parent_id = (select auth.uid()) or (select public.is_admin()));
grant select on public.payments to authenticated;

-- Called only by Edge Functions (service role) to mark a payment paid, atomically.
create or replace function public.mark_payment_paid(p_order_id text, p_payment_id text, p_method text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_pay public.payments; v_receipt text;
begin
  select * into v_pay from public.payments where razorpay_order_id = p_order_id for update;
  if not found then raise exception 'unknown order'; end if;
  if v_pay.status = 'paid' then return v_pay.id; end if;
  v_receipt := 'SB-' || to_char(now() at time zone 'Asia/Kolkata', 'YYYY') || '-' || lpad(nextval('public.receipt_seq')::text, 4, '0');
  update public.payments set status = 'paid', razorpay_payment_id = p_payment_id, method = p_method,
    receipt_no = v_receipt, paid_at = now() where id = v_pay.id;
  update public.enrolments set status = 'paid', paid_at = now() where id = v_pay.enrolment_id;
  return v_pay.id;
end $$;
revoke execute on function public.mark_payment_paid(text, text, text) from public, anon, authenticated;

-- Is the signed-in parent enrolled (paid) in this batch?
create or replace function public.is_enrolled(p_batch uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.enrolments e where e.batch_id = p_batch and e.parent_id = (select auth.uid()) and e.status = 'paid');
$$;
revoke execute on function public.is_enrolled(uuid) from public, anon;
grant execute on function public.is_enrolled(uuid) to authenticated;

create or replace function public.has_any_enrolment()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.enrolments e where e.parent_id = (select auth.uid()) and e.status = 'paid');
$$;
revoke execute on function public.has_any_enrolment() from public, anon;
grant execute on function public.has_any_enrolment() to authenticated;

-- ---------- classes (timetable + join link, visible to enrolled families) ----------
create table public.class_sessions (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.batches(id) on delete cascade,
  subject text not null check (char_length(subject) between 1 and 60),
  title text check (title is null or char_length(title) <= 160),
  starts_at timestamptz not null,
  duration_min int not null default 60 check (duration_min between 10 and 300),
  join_url text check (join_url is null or join_url ~ '^https://'),
  created_at timestamptz not null default now()
);
create index class_sessions_batch_idx on public.class_sessions (batch_id, starts_at);
alter table public.class_sessions enable row level security;
create policy "enrolled or admin read classes" on public.class_sessions for select to authenticated
  using ((select public.is_admin()) or public.is_enrolled(batch_id));
create policy "admin writes classes" on public.class_sessions for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
grant select, insert, update, delete on public.class_sessions to authenticated;

-- ---------- progress reports ----------
create table public.progress_reports (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  batch_id uuid references public.batches(id) on delete set null,
  month int not null check (month between 1 and 12),
  subject text not null check (char_length(subject) between 1 and 60),
  score numeric(5,1) check (score is null or score between 0 and 100),
  feedback text check (feedback is null or char_length(feedback) <= 3000),
  created_at timestamptz not null default now()
);
create index progress_student_idx on public.progress_reports (student_id);
alter table public.progress_reports enable row level security;
create policy "parent or admin read progress" on public.progress_reports for select to authenticated
  using ((select public.is_admin()) or exists (select 1 from public.students s where s.id = student_id and s.parent_id = (select auth.uid())));
create policy "admin writes progress" on public.progress_reports for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
grant select, insert, update, delete on public.progress_reports to authenticated;

-- ---------- materials ----------
create table public.materials (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid references public.batches(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  url text not null check (url ~ '^https://'),
  note text check (note is null or char_length(note) <= 500),
  created_at timestamptz not null default now()
);
alter table public.materials enable row level security;
create policy "enrolled or admin read materials" on public.materials for select to authenticated
  using ((select public.is_admin()) or (batch_id is null and public.has_any_enrolment()) or (batch_id is not null and public.is_enrolled(batch_id)));
create policy "admin writes materials" on public.materials for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
grant select, insert, update, delete on public.materials to authenticated;

-- ---------- announcements ----------
create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid references public.batches(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  body text not null check (char_length(body) between 1 and 3000),
  created_at timestamptz not null default now()
);
alter table public.announcements enable row level security;
create policy "families read announcements" on public.announcements for select to authenticated
  using ((select public.is_admin()) or batch_id is null or public.is_enrolled(batch_id));
create policy "admin writes announcements" on public.announcements for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
grant select, insert, update, delete on public.announcements to authenticated;

-- ---------- message threads on enquiries ----------
create table public.enquiry_messages (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  sender text not null check (sender in ('admin','parent')),
  author_id uuid not null default auth.uid() references auth.users(id) on delete set null,
  body text not null check (char_length(body) between 1 and 5000),
  created_at timestamptz not null default now()
);
create index enquiry_messages_enquiry_idx on public.enquiry_messages (enquiry_id, created_at);
alter table public.enquiry_messages enable row level security;
create policy "thread read" on public.enquiry_messages for select to authenticated
  using ((select public.is_admin()) or exists (select 1 from public.enquiries q where q.id = enquiry_id and q.user_id = (select auth.uid())));
create policy "admin replies" on public.enquiry_messages for insert to authenticated
  with check (sender = 'admin' and (select public.is_admin()) and author_id = (select auth.uid()));
create policy "parent replies on own thread" on public.enquiry_messages for insert to authenticated
  with check (sender = 'parent' and author_id = (select auth.uid())
    and exists (select 1 from public.enquiries q where q.id = enquiry_id and q.user_id = (select auth.uid())));
grant select, insert on public.enquiry_messages to authenticated;

-- A confirmed user claims messages they sent before signing up, matched by email.
create or replace function public.claim_my_enquiries()
returns int language plpgsql security definer set search_path = '' as $$
declare n int; v_email text; v_confirmed timestamptz;
begin
  select email, email_confirmed_at into v_email, v_confirmed from auth.users where id = (select auth.uid());
  if v_confirmed is null then return 0; end if;
  update public.enquiries set user_id = (select auth.uid()) where user_id is null and lower(email) = lower(v_email);
  get diagnostics n = row_count;
  return n;
end $$;
revoke execute on function public.claim_my_enquiries() from public, anon;
grant execute on function public.claim_my_enquiries() to authenticated;

-- ---------- starting batches (fees left empty for Maria to set) ----------
insert into public.batches (program_slug, name, audience, schedule, registration_open, sort) values
  ('foundation', 'Foundation · Winter Batch 2027', 'Grades 4–7', '3 live classes a week per subject, 60 min', true, 1),
  ('advanced', 'Advanced · Winter Batch 2027', 'Standards 8–12', '3 live classes a week per subject, 60 min', true, 2),
  ('competitive-exams', 'NEET-UG Preparation', 'NEET-UG aspirants', 'Announced with the batch', true, 3);

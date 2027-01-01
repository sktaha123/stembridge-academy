-- STEMBridge Academy: user profiles and roles
-- Every signed-up person gets a profile. Admin access lives in user_roles,
-- which the browser can never write, so public sign-up can never create an admin.

create extension if not exists "pgcrypto";

-- Profiles: one row per auth user
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null check (char_length(full_name) between 1 and 120),
  email       text not null,
  phone       text check (phone is null or phone ~ '^\+?[0-9 ()-]{7,20}$'),
  location    text check (location is null or char_length(location) <= 120),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index profiles_email_idx on public.profiles (lower(email));

-- Roles: only 'admin' for now; ordinary users simply have no row
create table public.user_roles (
  user_id     uuid not null references auth.users (id) on delete cascade,
  role        text not null check (role in ('admin')),
  granted_at  timestamptz not null default now(),
  primary key (user_id, role)
);

-- Keep updated_at current
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Create the profile from sign-up details (name, phone, location sent as user metadata)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, email, phone, location)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    new.email,
    nullif(trim(new.raw_user_meta_data ->> 'phone'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'location'), '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Role check used by RLS policies and the app
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.user_roles
    where user_id = (select auth.uid()) and role = 'admin'
  );
$$;

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;

create policy "Users read own profile, admins read all"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

create policy "Users update own profile, admins update any"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()))
  with check (id = (select auth.uid()) or (select public.is_admin()));

create policy "Users see own roles, admins see all"
  on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));

-- No insert/update/delete policies on user_roles: only the service role
-- (SQL editor or a secure server function) can grant admin.

-- Signed-in users may edit only their name, phone and location.
-- Email mirrors auth.users; id and timestamps are system-managed.
revoke update on public.profiles from authenticated, anon;
grant update (full_name, phone, location) on public.profiles to authenticated;
revoke all on public.user_roles from anon;
revoke insert, update, delete on public.user_roles from authenticated;
revoke all on public.profiles from anon;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Free demo requests are enquiries of kind 'demo'. Every new enquiry pings the
-- enquiry-notify function, which emails the academy once (notified_at guards repeats).
create extension if not exists pg_net with schema extensions;

alter table public.enquiries drop constraint enquiries_kind_check;
alter table public.enquiries add constraint enquiries_kind_check
  check (kind in ('contact','message','personalized','homeschool','competitive','counselling','program','demo'));
alter table public.enquiries add column if not exists notified_at timestamptz;

create or replace function public.notify_new_enquiry() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform net.http_post(
    url := 'https://jmzjtoihvhzrkaeumedb.supabase.co/functions/v1/enquiry-notify',
    body := jsonb_build_object('id', new.id),
    headers := '{"Content-Type":"application/json"}'::jsonb
  );
  return new;
exception when others then
  return new; -- never block an enquiry because the email ping failed
end $$;

drop trigger if exists enquiries_notify on public.enquiries;
create trigger enquiries_notify after insert on public.enquiries
  for each row execute function public.notify_new_enquiry();

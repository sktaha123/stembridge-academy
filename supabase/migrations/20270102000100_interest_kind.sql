-- Interest submissions from the Registration page. They are enquiries only:
-- no enrolment, no payment, no effect on seat counts (batch_availability counts paid enrolments).
alter table public.enquiries drop constraint if exists enquiries_kind_check;
alter table public.enquiries add constraint enquiries_kind_check
  check (kind in ('contact','message','personalized','homeschool','competitive','counselling','program','demo','interest'));

-- Original (struck-through) price for a discounted program. Payment always uses price_inr / price_usd.
alter table public.batches add column if not exists list_price_inr numeric check (list_price_inr > 0);
alter table public.batches add column if not exists list_price_usd numeric check (list_price_usd > 0);

-- Academic Counselling: 50% off.
update public.batches set
  list_price_inr = 700, price_inr = '{350}',
  list_price_usd = 40, price_usd = '{20}',
  unit_inr = 'session (45–60 minutes)', unit_usd = 'session (45–60 minutes)'
where program_slug = 'academic-counselling';

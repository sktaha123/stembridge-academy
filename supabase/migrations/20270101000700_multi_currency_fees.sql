-- Two price lists: rupees for families in India, dollars for families outside India.
alter table public.batches add column if not exists fee_usd numeric(10,2) check (fee_usd is null or fee_usd between 1 and 100000);
alter table public.batches add column if not exists fee_note text check (fee_note is null or char_length(fee_note) <= 200);
-- amount_inr holds the amount in the row's currency (kept under its original name so existing functions keep working).
alter table public.enrolments add column if not exists currency text not null default 'INR' check (currency in ('INR','USD'));
alter table public.payments add column if not exists currency text not null default 'INR' check (currency in ('INR','USD'));
comment on column public.enrolments.amount_inr is 'Amount in the currency column (INR or USD)';
comment on column public.payments.amount_inr is 'Amount in the currency column (INR or USD)';

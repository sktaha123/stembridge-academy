// Creates a Razorpay order for one student in one batch.
// The amount always comes from the database (batches.fee_inr or batches.fee_usd), and the currency from
// where the request came from (see _shared/region.ts). Neither is ever taken from the browser.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { currencyFor } from '../_shared/region.ts';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const keyId = Deno.env.get('RAZORPAY_KEY_ID');
  const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
  if (!keyId || !keySecret) return json({ error: 'Payments are not switched on yet.', code: 'not_configured' }, 503);

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const token = (req.headers.get('Authorization') ?? '').replace('Bearer ', '');
  const { data: { user } } = await admin.auth.getUser(token);
  if (!user) return json({ error: 'Please log in again.' }, 401);

  let body: { batch_id?: string; student_id?: string; currency?: string };
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const { batch_id, student_id } = body;
  if (!batch_id || !student_id) return json({ error: 'Choose a batch and a student.' }, 400);

  const currency = currencyFor(req);
  if (!currency) return json({ error: "We couldn't check which country you're in, so we can't take the payment yet. Please try again, or message us.", code: 'no_region' }, 409);
  // body.currency is only what the page was showing. If it differs, stop so the family sees the right total before paying.
  if (body.currency && body.currency !== currency) {
    return json({ error: 'The price for your location has changed. Please check the new total, then pay.', code: 'currency_changed', currency }, 409);
  }

  const { data: student } = await admin.from('students').select('id, full_name, parent_id').eq('id', student_id).maybeSingle();
  if (!student || student.parent_id !== user.id) return json({ error: 'Student not found.' }, 404);

  const { data: batch } = await admin.from('batches').select('*').eq('id', batch_id).maybeSingle();
  if (!batch) return json({ error: 'Batch not found.' }, 404);
  if (!batch.registration_open) return json({ error: 'Registration for this batch is closed.', code: 'closed' }, 409);
  const fee = currency === 'USD' ? batch.fee_usd : batch.fee_inr;
  if (fee == null) return json({ error: 'The fee for this batch has not been announced yet for your region.', code: 'no_fee' }, 409);

  const { count: paidCount } = await admin.from('enrolments').select('id', { count: 'exact', head: true }).eq('batch_id', batch_id).eq('status', 'paid');
  if (batch.seats && (paidCount ?? 0) >= batch.seats) return json({ error: 'This batch is full.', code: 'full' }, 409);

  const { data: already } = await admin.from('enrolments').select('id').eq('batch_id', batch_id).eq('student_id', student_id).eq('status', 'paid').maybeSingle();
  if (already) return json({ error: `${student.full_name} is already enrolled in this batch.`, code: 'already_enrolled' }, 409);

  // Reuse a pending enrolment for the same student and batch, so retries don't pile up.
  const amount = Number(fee);
  let { data: enrolment } = await admin.from('enrolments').select('id').eq('batch_id', batch_id).eq('student_id', student_id).eq('status', 'pending').maybeSingle();
  if (enrolment) {
    await admin.from('enrolments').update({ amount_inr: amount, currency }).eq('id', enrolment.id);
  } else {
    const ins = await admin.from('enrolments').insert({ parent_id: user.id, student_id, batch_id, amount_inr: amount, currency, status: 'pending' }).select('id').single();
    if (ins.error) return json({ error: 'Could not start enrolment.' }, 500);
    enrolment = ins.data;
  }

  const rz = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + btoa(`${keyId}:${keySecret}`) },
    body: JSON.stringify({
      amount: Math.round(amount * 100),
      currency,
      receipt: enrolment!.id.slice(0, 40),
      notes: { enrolment_id: enrolment!.id, batch: batch.name, student: student.full_name },
    }),
  });
  if (!rz.ok) {
    console.error('razorpay order failed', rz.status, await rz.text());
    return json({ error: 'Could not reach the payment gateway. Please try again.' }, 502);
  }
  const order = await rz.json();

  const pay = await admin.from('payments').insert({
    enrolment_id: enrolment!.id, parent_id: user.id, razorpay_order_id: order.id, amount_inr: amount, currency, status: 'created',
  }).select('id').single();
  if (pay.error) return json({ error: 'Could not record the payment.' }, 500);

  const { data: profile } = await admin.from('profiles').select('full_name, email, phone').eq('id', user.id).maybeSingle();
  return json({
    key_id: keyId,
    order_id: order.id,
    amount: order.amount,
    currency: order.currency,
    payment_id: pay.data.id,
    batch_name: batch.name,
    student_name: student.full_name,
    prefill: { name: profile?.full_name ?? '', email: profile?.email ?? user.email ?? '', contact: profile?.phone ?? '' },
  });
});

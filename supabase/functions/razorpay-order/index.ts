// Creates a Razorpay order for one student in one batch.
// The amount always comes from the database (batches.price_inr / price_usd, by number of subjects), never from the browser.
// The currency is the visitor's region (IP-detected on the website, correctable by the visitor): INR for India, USD elsewhere.
import { createClient } from 'npm:@supabase/supabase-js@2';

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

  let body: { batch_id?: string; student_id?: string; currency?: string; subjects?: unknown };
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const { batch_id, student_id } = body;
  const currency = body.currency === 'INR' ? 'INR' : 'USD';
  if (!batch_id || !student_id) return json({ error: 'Choose a batch and a student.' }, 400);

  const { data: student } = await admin.from('students').select('id, full_name, parent_id').eq('id', student_id).maybeSingle();
  if (!student || student.parent_id !== user.id) return json({ error: 'Student not found.' }, 404);

  const { data: profile } = await admin.from('profiles').select('full_name, email, phone').eq('id', user.id).maybeSingle();

  const { data: batch } = await admin.from('batches').select('*').eq('id', batch_id).maybeSingle();
  if (!batch) return json({ error: 'Batch not found.' }, 404);
  if (!batch.registration_open) return json({ error: 'Registration for this batch is closed.', code: 'closed' }, 409);
  if (batch.enquiry_only) return json({ error: 'This program is booked by enquiry.', code: 'enquiry_only' }, 409);
  if (batch.india_only && currency !== 'INR') return json({ error: 'This batch is currently available only to students in India.', code: 'india_only' }, 409);

  // Subjects: must come from the batch's list, no duplicates, between 1 and max_subjects.
  const offered: string[] = batch.subjects ?? [];
  const picked = Array.isArray(body.subjects) ? [...new Set(body.subjects.filter((x): x is string => typeof x === 'string'))] : [];
  if (offered.length > 0 && batch.max_subjects > 0) {
    if (picked.length === 0) return json({ error: 'Choose at least one subject.' }, 400);
    if (picked.length > batch.max_subjects) return json({ error: `Choose up to ${batch.max_subjects} subjects.` }, 400);
    if (picked.some((x) => !offered.includes(x))) return json({ error: 'Choose subjects from the list.' }, 400);
  }
  const subjects = offered.length > 0 && batch.max_subjects > 0 ? offered.filter((x) => picked.includes(x)) : [];
  const list: (number | string)[] | null = currency === 'USD' ? batch.price_usd : batch.price_inr;
  const fee = list && list.length ? list[Math.max(1, subjects.length) - 1] : null;
  if (fee == null) return json({ error: 'The fee for this batch has not been announced yet for your region.', code: 'no_fee' }, 409);

  if (batch.seats) {
    // Seats count students, not monthly payments. A student already in the batch can always renew.
    const { data: paidRows } = await admin.from('enrolments').select('student_id').eq('batch_id', batch_id).eq('status', 'paid');
    const inBatch = new Set((paidRows ?? []).map((r) => r.student_id));
    if (!inBatch.has(student_id) && inBatch.size >= batch.seats) return json({ error: 'This batch is full.', code: 'full' }, 409);
  }

  // Monthly plans are paid month by month, so an earlier paid month does not block a new payment.

  // Reuse a pending enrolment for the same student and batch, so retries don't pile up.
  const amount = Number(fee);
  let { data: enrolment } = await admin.from('enrolments').select('id').eq('batch_id', batch_id).eq('student_id', student_id).eq('status', 'pending').maybeSingle();
  if (enrolment) {
    await admin.from('enrolments').update({ amount_inr: amount, currency, subjects }).eq('id', enrolment.id);
  } else {
    const ins = await admin.from('enrolments').insert({ parent_id: user.id, student_id, batch_id, amount_inr: amount, currency, subjects, status: 'pending' }).select('id').single();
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
      notes: { enrolment_id: enrolment!.id, batch: batch.name, student: student.full_name, subjects: subjects.join(', ') },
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

  return json({
    key_id: keyId,
    order_id: order.id,
    amount: order.amount,
    currency: order.currency,
    payment_id: pay.data.id,
    batch_name: subjects.length ? `${batch.name} (${subjects.join(' + ')})` : batch.name,
    student_name: student.full_name,
    prefill: { name: profile?.full_name ?? '', email: profile?.email ?? user.email ?? '', contact: profile?.phone ?? '' },
  });
});

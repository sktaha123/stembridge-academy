// Creates a Razorpay order for one student in one batch.
// The amount always comes from the database (batches.price_inr / price_usd, by number of subjects), never from the browser.
// The currency is the visitor's region (IP-detected on the website): INR for India, USD elsewhere.
// Rupee prices need a signed location token from the website's /api/geo proving the visitor is in India (when GEO_SECRET is set).
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
async function fromIndia(tok: unknown, secret: string): Promise<boolean> {
  if (typeof tok !== 'string') return false;
  const [country, exp, sig] = tok.split('.');
  if (!country || !exp || !sig || country !== 'IN' || Number(exp) < Date.now() / 1000) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${country}.${exp}`)));
  const hex = Array.from(mac, (b) => b.toString(16).padStart(2, '0')).join('');
  if (hex.length !== sig.length) return false;
  let diff = 0;
  for (let i = 0; i < hex.length; i++) diff |= hex.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0;
}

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

  let body: { batch_id?: string; student_id?: string; currency?: string; geo_token?: unknown; subjects?: unknown; months?: unknown; phase1?: unknown };
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const { batch_id, student_id } = body;
  const currency = body.currency === 'INR' ? 'INR' : 'USD';
  if (!batch_id || !student_id) return json({ error: 'Choose a batch and a student.' }, 400);
  const geoSecret = Deno.env.get('GEO_SECRET');
  if (currency === 'INR' && geoSecret && !(await fromIndia(body.geo_token, geoSecret)))
    return json({ error: 'Rupee prices are for families in India. Please refresh the page to see the prices for your location.', code: 'region' }, 403);

  const { data: student } = await admin.from('students').select('id, full_name, parent_id').eq('id', student_id).maybeSingle();
  if (!student || student.parent_id !== user.id) return json({ error: 'Student not found.' }, 404);

  const { data: profile } = await admin.from('profiles').select('full_name, email, phone').eq('id', user.id).maybeSingle();

  const { data: batch } = await admin.from('batches').select('*').eq('id', batch_id).maybeSingle();
  if (!batch) return json({ error: 'Batch not found.' }, 404);
  if (!batch.registration_open) return json({ error: 'Registration for this batch is closed.', code: 'closed' }, 409);
  if (batch.enquiry_only) return json({ error: 'This program is booked by enquiry.', code: 'enquiry_only' }, 409);
  if (batch.india_only && currency !== 'INR') return json({ error: 'This batch is currently available only to students in India.', code: 'india_only' }, 409);

  // Subjects: must come from the batch's list, no duplicates, between 1 and max_subjects,
  // or a two-phase pathway when the batch offers one.
  const offered: string[] = batch.subjects ?? [];
  const strs = (v: unknown) => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string'))] : []);
  const picked = strs(body.subjects);
  let pathway = false;
  let phase1: string[] = [];
  let phase2: string[] = [];
  if (offered.length > 0 && batch.max_subjects > 0) {
    if (picked.length === 0) return json({ error: 'Choose at least one subject.' }, 400);
    if (picked.some((x) => !offered.includes(x))) return json({ error: 'Choose subjects from the list.' }, 400);
    // More subjects than can be studied at once: a pathway of two phases (Phase 1 = max_subjects, Phase 2 = the rest).
    if (batch.pathway && picked.length > batch.max_subjects && picked.length <= batch.max_subjects * 2) {
      pathway = true;
      const p1 = strs(body.phase1);
      if (p1.length !== batch.max_subjects || p1.some((x) => !picked.includes(x))) return json({ error: `Choose ${batch.max_subjects} of your subjects for Phase 1.` }, 400);
      phase1 = offered.filter((x) => p1.includes(x));
      phase2 = offered.filter((x) => picked.includes(x) && !p1.includes(x));
    } else if (picked.length > batch.max_subjects) {
      return json({ error: `Choose up to ${batch.max_subjects} subjects.` }, 400);
    }
  }
  const subjects = offered.length > 0 && batch.max_subjects > 0 ? offered.filter((x) => picked.includes(x)) : [];
  // In a pathway, the amount paid now is for Phase 1 (max_subjects subjects). Phase 2 is charged at its own subject count later.
  const priceCount = pathway ? batch.max_subjects : Math.max(1, subjects.length);
  const list: (number | string)[] | null = currency === 'USD' ? batch.price_usd : batch.price_inr;
  const monthly = list && list.length ? list[priceCount - 1] : null;
  if (monthly == null) return json({ error: 'The fee for this batch has not been announced yet for your region.', code: 'no_fee' }, 409);
  // Payment duration: how many months are paid now. No discount: amount = monthly fee x months.
  const allowed: number[] = batch.durations?.length ? batch.durations : [1];
  const months = Number(body.months ?? 1);
  if (!allowed.includes(months)) return json({ error: 'Choose a payment duration from the list.' }, 400);
  const fee = Number(monthly) * months;

  // Slots count students with a confirmed (paid) enrolment, not monthly payments. A student already in can always renew.
  const subjectSeats: Record<string, number> = batch.subject_seats ?? {};
  if (batch.seats || Object.keys(subjectSeats).length) {
    const { data: paidRows } = await admin.from('enrolments').select('student_id, subjects').eq('batch_id', batch_id).eq('status', 'paid');
    const rows = paidRows ?? [];
    const inBatch = new Set(rows.map((r) => r.student_id));
    if (batch.seats && !inBatch.has(student_id) && inBatch.size >= batch.seats) return json({ error: 'This batch is full.', code: 'full' }, 409);
    for (const sub of subjects) {
      const cap = subjectSeats[sub];
      if (cap == null) continue;
      const taken = new Set(rows.filter((r) => (r.subjects ?? []).includes(sub)).map((r) => r.student_id));
      if (!taken.has(student_id) && taken.size >= cap) return json({ error: `${sub} is full.`, code: 'full' }, 409);
    }
  }

  // Monthly plans are paid month by month, so an earlier paid month does not block a new payment.

  // Reuse a pending enrolment for the same student and batch, so retries don't pile up.
  const amount = Number(fee);
  let { data: enrolment } = await admin.from('enrolments').select('id').eq('batch_id', batch_id).eq('student_id', student_id).eq('status', 'pending').maybeSingle();
  if (enrolment) {
    await admin.from('enrolments').update({ amount_inr: amount, currency, subjects, months, pathway, phase1, phase2 }).eq('id', enrolment.id);
  } else {
    const ins = await admin.from('enrolments').insert({ parent_id: user.id, student_id, batch_id, amount_inr: amount, currency, subjects, months, pathway, phase1, phase2, status: 'pending' }).select('id').single();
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
      notes: { enrolment_id: enrolment!.id, batch: batch.name, student: student.full_name, subjects: subjects.join(', '), months: String(months), phases: pathway ? `1: ${phase1.join(' + ')} / 2: ${phase2.join(' + ')}` : '' },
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
    batch_name: `${batch.name}${subjects.length ? ` (${pathway ? `${subjects.length} subjects, Phase 1: ${phase1.join(' + ')}` : subjects.join(' + ')})` : ''}${months > 1 ? ` · ${months} months` : ''}`,
    student_name: student.full_name,
    prefill: { name: profile?.full_name ?? '', email: profile?.email ?? user.email ?? '', contact: profile?.phone ?? '' },
  });
});

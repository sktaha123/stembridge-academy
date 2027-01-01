// Verifies the Razorpay checkout signature, confirms the payment with Razorpay,
// and marks the enrolment paid. Safe to call more than once.
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

async function hmacHex(secret: string, message: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const keyId = Deno.env.get('RAZORPAY_KEY_ID');
  const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
  if (!keyId || !keySecret) return json({ error: 'Payments are not switched on yet.' }, 503);

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const token = (req.headers.get('Authorization') ?? '').replace('Bearer ', '');
  const { data: { user } } = await admin.auth.getUser(token);
  if (!user) return json({ error: 'Please log in again.' }, 401);

  let b: { razorpay_order_id?: string; razorpay_payment_id?: string; razorpay_signature?: string };
  try { b = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = b;
  if (!orderId || !paymentId || !signature) return json({ error: 'Missing payment details.' }, 400);

  const expected = await hmacHex(keySecret, `${orderId}|${paymentId}`);
  if (!safeEqual(expected, signature)) return json({ error: 'Payment could not be verified.' }, 400);

  const { data: pay } = await admin.from('payments').select('id, parent_id, amount_inr').eq('razorpay_order_id', orderId).maybeSingle();
  if (!pay || pay.parent_id !== user.id) return json({ error: 'Payment not found.' }, 404);

  const rz = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: 'Basic ' + btoa(`${keyId}:${keySecret}`) },
  });
  if (!rz.ok) return json({ error: 'Could not confirm the payment with Razorpay.' }, 502);
  const p = await rz.json();
  const okStatus = p.status === 'captured' || p.status === 'authorized';
  if (!okStatus || p.order_id !== orderId || p.amount !== Math.round(Number(pay.amount_inr) * 100)) {
    return json({ error: 'Payment is not complete.', status: p.status }, 409);
  }

  const { error } = await admin.rpc('mark_payment_paid', { p_order_id: orderId, p_payment_id: paymentId, p_method: p.method ?? null });
  if (error) return json({ error: 'Could not update the enrolment.' }, 500);
  return json({ payment_id: pay.id });
});

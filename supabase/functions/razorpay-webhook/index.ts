// Razorpay webhook: confirms payments even if the parent closed the browser.
// Set the webhook secret in Supabase as RAZORPAY_WEBHOOK_SECRET.
import { createClient } from 'npm:@supabase/supabase-js@2';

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
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const secret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET');
  if (!secret) return new Response('Not configured', { status: 503 });

  const raw = await req.text();
  const sig = req.headers.get('X-Razorpay-Signature') ?? '';
  if (!safeEqual(await hmacHex(secret, raw), sig)) return new Response('Bad signature', { status: 400 });

  const evt = JSON.parse(raw);
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const payment = evt?.payload?.payment?.entity;

  if ((evt.event === 'payment.captured' || evt.event === 'order.paid') && payment?.order_id) {
    const { data: row } = await admin.from('payments').select('amount_inr').eq('razorpay_order_id', payment.order_id).maybeSingle();
    if (row && Math.round(Number(row.amount_inr) * 100) === payment.amount) {
      const { error } = await admin.rpc('mark_payment_paid', { p_order_id: payment.order_id, p_payment_id: payment.id, p_method: payment.method ?? null });
      if (error) return new Response('Update failed', { status: 500 });
    }
  } else if (evt.event === 'payment.failed' && payment?.order_id) {
    await admin.from('payments').update({ status: 'failed', razorpay_payment_id: payment.id }).eq('razorpay_order_id', payment.order_id).eq('status', 'created');
  }
  return new Response('ok');
});

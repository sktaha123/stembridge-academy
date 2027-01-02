// Emails an announcement to the registered email of every family who should see it.
// Called by the admin portal right after an announcement is posted. Admins only.
// Needs the RESEND_API_KEY secret. Sender: ANNOUNCE_FROM secret, or the default below.
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const token = (req.headers.get('Authorization') ?? '').replace('Bearer ', '');
  const { data: { user } } = await admin.auth.getUser(token);
  if (!user) return json({ error: 'Please log in again.' }, 401);
  const { data: role } = await admin.from('user_roles').select('role').eq('user_id', user.id).eq('role', 'admin').maybeSingle();
  if (!role) return json({ error: 'Admins only.' }, 403);

  const key = Deno.env.get('RESEND_API_KEY');
  if (!key) return json({ error: 'Email is not switched on yet.', code: 'not_configured' }, 503);
  const from = Deno.env.get('ANNOUNCE_FROM') ?? 'STEMbridge with Maria <hello@bridgingstemwithmaria.com>';

  let id: string | undefined;
  try { ({ id } = await req.json()); } catch { /* fallthrough */ }
  if (!id) return json({ error: 'Bad request' }, 400);
  const { data: a } = await admin.from('announcements').select('*').eq('id', id).maybeSingle();
  if (!a) return json({ error: 'Announcement not found.' }, 404);

  // Recipients: families enrolled (paid) in the batch, or every non-admin account.
  let parentIds: string[];
  if (a.batch_id) {
    const { data } = await admin.from('enrolments').select('parent_id').eq('batch_id', a.batch_id).eq('status', 'paid');
    parentIds = [...new Set((data ?? []).map((r) => r.parent_id as string))];
  } else {
    const [{ data: all }, { data: admins }] = await Promise.all([
      admin.from('profiles').select('id'),
      admin.from('user_roles').select('user_id').eq('role', 'admin'),
    ]);
    const skip = new Set((admins ?? []).map((r) => r.user_id as string));
    parentIds = (all ?? []).map((r) => r.id as string).filter((x) => !skip.has(x));
  }
  if (parentIds.length === 0) {
    await admin.from('announcements').update({ emailed_at: new Date().toISOString(), emailed_count: 0 }).eq('id', id);
    return json({ sent: 0 });
  }
  const { data: people } = await admin.from('profiles').select('email, full_name').in('id', parentIds);
  const list = (people ?? []).filter((p) => p.email);

  const site = 'https://bridgingstemwithmaria.com';
  const html = (name: string) => `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#0F1729">
<p style="font-size:13px;color:#6A7284;margin:0 0 16px">STEMbridge with Maria · Announcement</p>
<h1 style="font-size:22px;margin:0 0 14px">${esc(a.title)}</h1>
<p style="margin:0 0 12px">Dear ${esc(name || 'parent')},</p>
<p style="white-space:pre-wrap;line-height:1.6;margin:0 0 20px">${esc(a.body)}</p>
<p style="margin:0 0 24px"><a href="${site}/dashboard/announcements" style="background:#0F1729;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none">Open your dashboard</a></p>
<p style="font-size:12px;color:#6A7284">You receive this because you have an account with STEMbridge with Maria.</p></div>`;

  let sent = 0;
  for (let i = 0; i < list.length; i += 100) {
    const chunk = list.slice(i, i + 100).map((p) => ({
      from, to: [p.email as string], subject: `STEMbridge: ${a.title}`, html: html(p.full_name as string),
      text: `${a.title}\n\n${a.body}\n\nOpen your dashboard: ${site}/dashboard/announcements`,
    }));
    const r = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(chunk),
    });
    if (!r.ok) return json({ error: 'The email service refused the request.', detail: (await r.text()).slice(0, 300), sent }, 502);
    sent += chunk.length;
  }
  await admin.from('announcements').update({ emailed_at: new Date().toISOString(), emailed_count: sent }).eq('id', id);
  return json({ sent });
});

// Emails the academy when a new enquiry or free demo request arrives.
// Called by a database trigger with { id }. It reads the row itself and only
// sends for a fresh, not-yet-notified enquiry, so calling it directly can't be abused.
// Needs RESEND_API_KEY. Optional: ADMIN_EMAIL (default mariahsk240@gmail.com), NOTIFY_FROM.
import { createClient } from 'npm:@supabase/supabase-js@2';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const KIND: Record<string, string> = {
  demo: 'Free demo request', interest: 'New interest submission (not an enrolment)', contact: 'Contact enquiry', message: 'Message', personalized: 'Personalised 1:1 enquiry',
  homeschool: 'Homeschool enquiry', competitive: 'Competitive exams enquiry', counselling: 'Counselling enquiry', program: 'Program enquiry',
};
const LABEL: Record<string, string> = {
  student_name: 'Student name', grade: 'Grade', subjects: 'Subjects', preferred_time: 'Preferred days and time', board: 'School board',
};

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  let id: string | undefined;
  try { ({ id } = await req.json()); } catch { /* fallthrough */ }
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return json({ error: 'Bad request' }, 400);

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: e } = await db.from('enquiries').select('*').eq('id', id).maybeSingle();
  if (!e) return json({ error: 'Not found' }, 404);
  if (e.notified_at) return json({ skipped: 'already sent' });
  if (Date.now() - new Date(e.created_at).getTime() > 15 * 60 * 1000) return json({ skipped: 'too old' });

  const key = Deno.env.get('RESEND_API_KEY');
  if (!key) return json({ error: 'Email is not switched on yet.', code: 'not_configured' }, 503);
  const to = Deno.env.get('ADMIN_EMAIL') ?? 'mariahsk240@gmail.com';
  const from = Deno.env.get('NOTIFY_FROM') ?? 'STEMbridge with Maria <onboarding@resend.dev>';

  const title = KIND[e.kind] ?? 'New enquiry';
  const rows: [string, unknown][] = [
    ['Parent / name', e.name], ['Email', e.email], ['Phone', e.phone], ['Country', e.country], ['Program', e.program],
    ...Object.entries(e.details ?? {}).map(([k, v]) => [LABEL[k] ?? k.replace(/_/g, ' '), Array.isArray(v) ? v.join(', ') : v] as [string, unknown]),
    ['Message', e.message],
  ];
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#101828">
<p style="font-size:13px;color:#667085;margin:0 0 12px">STEMbridge with Maria · ${esc(title)}</p>
<h1 style="font-size:20px;margin:0 0 16px">${esc(title)} from ${esc(e.name)}</h1>
<table style="width:100%;border-collapse:collapse;font-size:14px">${rows.filter(([, v]) => v != null && String(v).trim() !== '')
    .map(([k, v]) => `<tr><td style="padding:8px 10px;border-bottom:1px solid #EAECF0;color:#667085;width:38%;vertical-align:top">${esc(k)}</td><td style="padding:8px 10px;border-bottom:1px solid #EAECF0;white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table>
<p style="margin:20px 0 0"><a href="https://bridgingstemwithmaria.com/admin" style="background:#FFD23F;color:#101828;padding:10px 16px;border-radius:10px;border:2px solid #101828;text-decoration:none;font-weight:bold">Open admin portal</a></p>
</div>`;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], reply_to: e.email, subject: `${title}: ${e.name}`, html }),
  });
  if (!r.ok) return json({ error: 'Email failed', detail: await r.text() }, 502);
  await db.from('enquiries').update({ notified_at: new Date().toISOString() }).eq('id', id);
  return json({ sent: true });
});

// PREVIEW BRANCH ONLY. Never merge. ?menu=1|2|3 picks a menu look. ?demo=IN|US|none|switch shows made-up
// sample data in place of every Supabase call, so the signed-in pages can be looked at without an account.
const q = new URLSearchParams(location.search);
const keep = (k: string) => { const v = q.get(k); if (v) sessionStorage.setItem(k, v); return v ?? sessionStorage.getItem(k); };
document.documentElement.dataset.menu = keep('menu') ?? '1';
const demo = keep('demo');
if (demo && demo !== 'off') {
  const user = { id: 'u1', email: 'parent@example.com', aud: 'authenticated', role: 'authenticated', app_metadata: {}, user_metadata: { full_name: 'Sample Parent' }, created_at: '2027-01-01' };
  localStorage.setItem('sb-jmzjtoihvhzrkaeumedb-auth-token', JSON.stringify({ access_token: 'demo.demo.demo', refresh_token: 'demo', token_type: 'bearer', expires_in: 360000, expires_at: Math.floor(Date.now() / 1000) + 360000, user }));
  const rows: Record<string, unknown> = {
    profiles: [{ id: 'u1', full_name: 'Sample Parent', email: user.email, phone: '+91 00000 00000', location: null, created_at: '2027-01-01' }],
    students: [{ id: 's1', parent_id: 'u1', full_name: 'Sample Student', grade: 'Grade 6', school_board: 'CBSE', created_at: '2027-01-01' }],
    batches: [{ id: 'b1', program_slug: 'foundation', name: 'Sample batch', audience: 'Grades 4-7', schedule: null, start_date: null, seats: null, fee_inr: 4999, fee_usd: 99, fee_note: 'Sample prices', registration_open: true, sort: 1 }],
    enquiry_messages: [{ id: 'm1' }, { id: 'm2' }],
  };
  const real = window.fetch.bind(window);
  let region = demo === 'IN' ? 'INR' : demo === 'none' ? null : 'USD';
  window.fetch = async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    if (!url.includes('.supabase.co')) return real(input, init);
    const json = (b: unknown, status = 200, h = {}) => new Response(JSON.stringify(b), { status, headers: { 'Content-Type': 'application/json', ...h } });
    if (url.includes('/functions/v1/region')) return json({ currency: region });
    if (url.includes('/functions/v1/razorpay-order')) {
      region = region === 'USD' ? 'INR' : 'USD';
      return json({ error: 'The price for your location has changed. Please check the new total, then pay.', code: 'currency_changed', currency: region }, 409);
    }
    if (url.includes('/rpc/is_admin')) return json(sessionStorage.getItem('demo_admin') === '1');
    const t = url.match(/\/rest\/v1\/(\w+)/)?.[1] ?? '';
    const r = (rows[t] as unknown[]) ?? [];
    const accept = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined)).get('accept') ?? '';
    return json(accept.includes('vnd.pgrst.object') ? r[0] ?? null : r, 200, { 'Content-Range': `0-${Math.max(0, r.length - 1)}/${r.length}` });
  };
  if (q.get('admin')) sessionStorage.setItem('demo_admin', q.get('admin')!);
}

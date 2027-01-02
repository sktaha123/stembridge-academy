import { Fragment, useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase, type Profile } from '../lib/supabase';
import {
  PROGRAM_NAMES, dateTime, day, inr, money, type Cur,
  type Announcement, type Batch, type ClassSession, type Enquiry, type EnquiryMessage, type Enrolment, type Material, type Payment, type ProgressReport, type Student,
} from '../lib/db';
import PortalShell, { PTop, StatusTag } from './PortalShell';

// ---------- data helpers ----------
function useTable<T>(table: string, order = 'created_at', asc = false) {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    const { data } = await supabase.from(table).select('*').order(order, { ascending: asc }).limit(1000);
    setRows((data as T[]) ?? []);
    setLoading(false);
  }, [table, order, asc]);
  useEffect(() => { void reload(); }, [reload]);
  return { rows, loading, reload };
}
/** Totals per currency, e.g. "₹12,000.00 + $150.00". */
function collected(rows: { amount_inr: number; currency: Cur }[]) {
  const t: Record<Cur, number> = { INR: 0, USD: 0 };
  for (const r of rows) t[r.currency ?? 'INR'] += Number(r.amount_inr);
  const parts = (['INR', 'USD'] as Cur[]).filter((c) => t[c] > 0).map((c) => money(t[c], c));
  return parts.length ? parts.join(' + ') : money(0, 'INR');
}
const fd = (e: FormEvent<HTMLFormElement>) => Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
const orNull = (v?: string) => (v && v.trim() ? v.trim() : null);

function BatchSelect({ batches, name = 'batch_id', all, defaultValue, required }: { batches: Batch[]; name?: string; all?: string; defaultValue?: string; required?: boolean }) {
  return (
    <select name={name} defaultValue={defaultValue ?? ''} required={required}>
      {all ? <option value="">{all}</option> : <option value="" disabled>Choose a batch…</option>}
      {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
    </select>
  );
}

// ---------- layout ----------
export function AdminLayout() {
  const [newCount, setNewCount] = useState(0);
  useEffect(() => {
    supabase.from('enquiries').select('id', { count: 'exact', head: true }).eq('status', 'new').then(({ count }) => setNewCount(count ?? 0));
  }, []);
  return (
    <PortalShell
      nav={[
        { to: '/admin', label: 'Today', end: true, tab: true, icon: 'home' },
        { to: '/admin/inbox', label: 'Inbox', badge: newCount, tab: true, icon: 'inbox' },
        { to: '/admin/students', label: 'Students', tab: true, icon: 'users' },
        { to: '/admin/batches', label: 'Programs & batches' },
        { to: '/admin/fees', label: 'Fees and slots' },
        { to: '/admin/classes', label: 'Classes' },
        { to: '/admin/progress', label: 'Progress' },
        { to: '/admin/materials', label: 'Materials' },
        { to: '/admin/announcements', label: 'Announcements' },
        { to: '/admin/payments', label: 'Payments', tab: true, icon: 'card' },
        { to: '/admin/users', label: 'All accounts' },
      ]}
      help={<><strong style={{ display: 'block', marginBottom: 4 }}>Admin portal</strong><Link to="/">View the website</Link></>}
    />
  );
}

// ---------- Today ----------
export function AdminToday() {
  const enq = useTable<Enquiry>('enquiries');
  const pay = useTable<Payment>('payments');
  const cls = useTable<ClassSession>('class_sessions', 'starts_at', true);
  const bat = useTable<Batch>('batches', 'sort', true);
  const fam = useTable<Profile>('profiles');
  const newFam = fam.rows.filter((p) => Date.now() - new Date(p.created_at).getTime() < 7 * 864e5);
  const today = new Date().toDateString();
  const todays = cls.rows.filter((c) => new Date(c.starts_at).toDateString() === today);
  const fresh = enq.rows.filter((e) => e.status === 'new');
  const demos = enq.rows.filter((e) => e.kind === 'demo' && e.status !== 'closed');
  const paid = pay.rows.filter((p) => p.status === 'paid');
  const stuck = pay.rows.filter((p) => p.status === 'failed').slice(0, 5);
  const month = paid.filter((p) => new Date(p.paid_at ?? p.created_at).getMonth() === new Date().getMonth() && new Date(p.paid_at ?? p.created_at).getFullYear() === new Date().getFullYear());
  const noFee = bat.rows.filter((b) => b.registration_open && !b.enquiry_only && (!b.price_inr?.length || (!b.india_only && !b.price_usd?.length)));

  return (
    <>
      <PTop eyebrow={new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })} title="Today" />
      {noFee.length > 0 && (
        <p className="notice-err" style={{ background: '#FFF4E6', color: '#5C4A1E', marginBottom: 16 }}>
          {noFee.length} open batch{noFee.length > 1 ? 'es are' : ' is'} missing a rupee or dollar fee. <Link to="/admin/fees">Set fees</Link>
        </p>
      )}
      <div className="p-grid" style={{ marginBottom: 16 }}>
        {[[fresh.length, 'New messages', '/admin/inbox'], [newFam.length, 'New sign-ups (7 days)', '/admin/students'], [todays.length, 'Classes today', '/admin/classes'], [month.length, 'Payments this month', '/admin/payments'], [collected(month), 'Collected this month', '/admin/payments']].map(([n, l, to], i) => (
          <Link key={String(l)} to={String(to)} className={`p-card lift${i === 3 ? ' p-dark' : ''}`} style={{ textDecoration: 'none' }}>
            <p style={{ margin: 0, fontSize: 34, fontWeight: 600, letterSpacing: '-0.03em' }}>{n}</p>
            <p className="p-muted" style={{ color: i === 3 ? '#A3A5AB' : undefined }}>{l}</p>
          </Link>
        ))}
      </div>
      <div className="p-grid">
        <div className="p-card">
          <h2>New messages</h2>
          {fresh.length === 0 ? <p className="p-muted">All caught up.</p> : fresh.slice(0, 6).map((e) => (
            <Link key={e.id} to={`/admin/inbox?id=${e.id}`} style={{ display: 'block', textDecoration: 'none', padding: '10px 0', borderBottom: '1px solid #f0f1ee' }}>
              <strong style={{ fontWeight: 600, fontSize: 14 }}>{e.name}</strong> <span className="p-muted" style={{ fontSize: 12 }}>· {e.program ?? e.kind} · {day(e.created_at)}</span>
              <span className="p-muted" style={{ display: 'block', fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.message}</span>
            </Link>
          ))}
        </div>
        <div className="p-card">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>Free demo requests {demos.length > 0 && <span className="p-demo-tag">{demos.length}</span>}</h2>
          {demos.length === 0 ? <p className="p-muted">No pending demo requests.</p> : demos.slice(0, 6).map((e) => (
            <Link key={e.id} to={`/admin/inbox?id=${e.id}`} style={{ display: 'block', textDecoration: 'none', padding: '10px 0', borderBottom: '1px solid #f0f1ee' }}>
              <strong style={{ fontWeight: 600, fontSize: 14 }}>{String(e.details?.student_name ?? e.name)}</strong> <span className="p-muted" style={{ fontSize: 12 }}>· {String(e.details?.grade ?? '')} · {day(e.created_at)}{e.status === 'new' ? ' · new' : ''}</span>
              <span className="p-muted" style={{ display: 'block', fontSize: 13 }}>{[e.program, Array.isArray(e.details?.subjects) ? (e.details.subjects as string[]).join(', ') : null, e.details?.preferred_time as string | undefined].filter(Boolean).join(' · ')}</span>
            </Link>
          ))}
          {demos.length > 0 && <Link to="/admin/inbox" className="p-btn light sm" style={{ marginTop: 10 }}>Open inbox</Link>}
        </div>
        <div className="p-card">
          <h2>Classes today</h2>
          {todays.length === 0 ? <p className="p-muted">No classes scheduled today.</p> : todays.map((c) => (
            <p key={c.id} style={{ margin: '0 0 10px', fontSize: 14 }}><strong style={{ fontWeight: 500 }}>{new Date(c.starts_at).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}</strong> · {c.subject} · {bat.rows.find((b) => b.id === c.batch_id)?.name}</p>
          ))}
        </div>
        <div className="p-card">
          <h2>Failed payments</h2>
          {stuck.length === 0 ? <p className="p-muted">None.</p> : stuck.map((p) => <p key={p.id} style={{ margin: '0 0 8px', fontSize: 13 }}>{money(p.amount_inr, p.currency)} · {day(p.created_at)} · {p.razorpay_order_id}</p>)}
        </div>
      </div>
    </>
  );
}

// ---------- Inbox ----------
const KIND: Record<string, string> = { demo: 'Free demo', interest: 'Interest (not enrolled)', message: 'Message', contact: 'Program enquiry', personalized: '1:1 request', homeschool: 'Homeschool', competitive: 'Competitive exams', counselling: 'Counselling', program: 'Program' };
const STATUS = ['new', 'open', 'waiting', 'closed'] as const;
const label = (k: string) => k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

export function AdminInbox() {
  const [params, setParams] = useSearchParams();
  const enq = useTable<Enquiry>('enquiries');
  const [msgs, setMsgs] = useState<EnquiryMessage[]>([]);
  const [filter, setFilter] = useState<'active' | 'all' | 'demo' | 'interest' | (typeof STATUS)[number]>('active');
  const [err, setErr] = useState('');
  const openId = params.get('id');

  const loadMsgs = useCallback(async () => {
    const { data } = await supabase.from('enquiry_messages').select('*').order('created_at');
    setMsgs((data as EnquiryMessage[]) ?? []);
  }, []);
  useEffect(() => { void loadMsgs(); }, [loadMsgs]);

  const shown = enq.rows.filter((r) => filter === 'all' || (filter === 'demo' ? r.kind === 'demo' : filter === 'interest' ? r.kind === 'interest' : filter === 'active' ? r.status !== 'closed' : r.status === filter));
  const open = enq.rows.find((r) => r.id === openId);

  async function update(id: string, patch: Partial<Pick<Enquiry, 'status' | 'admin_note'>>) {
    const { error } = await supabase.from('enquiries').update(patch).eq('id', id);
    if (error) return setErr(error.message);
    await enq.reload();
  }
  function pick(r: Enquiry) {
    setParams({ id: r.id });
    if (r.status === 'new') void update(r.id, { status: 'open' });
  }
  async function reply(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!open) return;
    const form = e.currentTarget;
    const body = String(new FormData(form).get('body') ?? '').trim();
    if (!body) return;
    const { error } = await supabase.from('enquiry_messages').insert({ enquiry_id: open.id, sender: 'admin', body });
    if (error) return setErr(error.message);
    form.reset();
    if (open.status !== 'closed') await update(open.id, { status: 'waiting' });
    await loadMsgs();
  }

  return (
    <>
      <PTop title="Inbox" right={
        <label className="p-field" style={{ minWidth: 180 }}>Show
          <select value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)}>
            <option value="active">Not closed</option>
            <option value="demo">Free demo requests</option>
            <option value="interest">Interest submissions</option>
            {STATUS.map((s) => <option key={s} value={s}>{label(s === 'waiting' ? 'waiting on parent' : s)}</option>)}
            <option value="all">All</option>
          </select>
        </label>
      } />
      {err && <p className="notice-err">{err}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
        <div className="p-card" style={{ flex: '1 1 320px', padding: 8, maxHeight: '75vh', overflow: 'auto' }}>
          {shown.length === 0 && <p className="p-muted" style={{ padding: 16 }}>{enq.loading ? 'Loading…' : 'Nothing here.'}</p>}
          {shown.map((r) => (
            <button key={r.id} type="button" onClick={() => pick(r)} style={{ all: 'unset', boxSizing: 'border-box', display: 'block', width: '100%', cursor: 'pointer', padding: '12px 14px', borderRadius: 14, background: r.id === openId ? '#EEF2FE' : undefined }}>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {r.status === 'new' && <span aria-label="New" style={{ width: 8, height: 8, borderRadius: 4, background: '#2A56F5', flex: '0 0 auto' }} />}
                <strong style={{ fontWeight: r.status === 'new' ? 700 : 500, fontSize: 14 }}>{r.name}</strong>
                <span className="p-muted" style={{ fontSize: 12, marginLeft: 'auto' }}>{day(r.created_at)}</span>
              </span>
              <span className="p-muted" style={{ display: 'block', fontSize: 12 }}>{r.kind === 'demo' && <span className="p-demo-tag">Free demo</span>}{KIND[r.kind] ?? r.kind}{r.program ? ` · ${r.program}` : ''}</span>
              <span className="p-muted" style={{ display: 'block', fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.message}</span>
            </button>
          ))}
        </div>
        <div className="p-card" style={{ flex: '2 1 460px' }}>
          {!open ? <p className="p-muted">Choose a message to read it.</p> : (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20 }}>{open.name}</h2>
                  <p className="p-muted" style={{ fontSize: 13 }}>{KIND[open.kind] ?? open.kind}{open.program ? ` · ${open.program}` : ''} · {dateTime(open.created_at)}</p>
                </div>
                <label className="p-field" style={{ minWidth: 170 }}>Status
                  <select value={open.status} onChange={(e) => void update(open.id, { status: e.target.value as Enquiry['status'] })}>
                    {STATUS.map((s) => <option key={s} value={s}>{label(s === 'waiting' ? 'waiting on parent' : s)}</option>)}
                  </select>
                </label>
              </div>
              <dl style={{ display: 'grid', gridTemplateColumns: 'minmax(120px,200px) 1fr', gap: '6px 14px', margin: '16px 0', fontSize: 14 }}>
                <dt className="p-muted">Email</dt><dd style={{ margin: 0 }}><a href={`mailto:${open.email}`}>{open.email}</a></dd>
                {open.phone && <><dt className="p-muted">Phone</dt><dd style={{ margin: 0 }}><a href={`https://wa.me/${open.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">{open.phone}</a> (WhatsApp)</dd></>}
                {open.country && <><dt className="p-muted">Country</dt><dd style={{ margin: 0 }}>{open.country}</dd></>}
                {Object.entries(open.details ?? {}).map(([k, v]) => <Fragment key={k}><dt className="p-muted">{label(k)}</dt><dd style={{ margin: 0 }}>{Array.isArray(v) ? v.join(', ') : v}</dd></Fragment>)}
                <dt className="p-muted">Account</dt><dd style={{ margin: 0 }}>{open.user_id ? 'Has an account: replies appear in their portal' : 'No account yet: reply by email too'}</dd>
              </dl>
              <div className="p-thread">
                {open.message && <div className="p-bubble them">{open.message}<small>{dateTime(open.created_at)}</small></div>}
                {msgs.filter((m) => m.enquiry_id === open.id).map((m) => (
                  <div key={m.id} className={`p-bubble ${m.sender === 'admin' ? 'me' : 'them'}`}>{m.body}<small>{m.sender === 'admin' ? 'You · ' : ''}{dateTime(m.created_at)}</small></div>
                ))}
              </div>
              <form onSubmit={(e) => void reply(e)} style={{ display: 'grid', gap: 8, marginTop: 16 }}>
                <label className="p-field">Reply<textarea name="body" required maxLength={4000} placeholder={open.user_id ? 'Your reply appears in their portal' : 'Saved here; also send it by email below'} /></label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button className="p-btn">Send reply</button>
                  <a className="p-btn light" href={`mailto:${open.email}?subject=${encodeURIComponent('Re: your STEMbridge enquiry')}`}>Reply by email</a>
                  {open.phone && <a className="p-btn light" href={`https://wa.me/${open.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">WhatsApp</a>}
                </div>
              </form>
              <label className="p-field" style={{ marginTop: 16 }}>Private note (only admins see this)
                <input key={open.id} defaultValue={open.admin_note ?? ''} onBlur={(e) => e.target.value !== (open.admin_note ?? '') && void update(open.id, { admin_note: e.target.value })} />
              </label>
            </>
          )}
        </div>
      </div>
    </>
  );
}

// ---------- Students ----------
export function AdminStudents() {
  const st = useTable<Student>('students');
  const pr = useTable<Profile>('profiles');
  const en = useTable<Enrolment>('enrolments');
  const ba = useTable<Batch>('batches', 'sort', true);
  const [q, setQ] = useState('');
  const weekAgo = Date.now() - 7 * 864e5;
  const [admins, setAdmins] = useState<string[]>([]);
  useEffect(() => { void supabase.from('user_roles').select('user_id').then(({ data }) => setAdmins((data ?? []).map((r) => r.user_id as string))); }, []);
  const rows = pr.rows.filter((p) => !admins.includes(p.id)).map((p) => ({ p, s: st.rows.find((x) => x.parent_id === p.id) }));
  const shown = rows.filter(({ p, s }) => !q || [s?.full_name, s?.grade, p.full_name, p.email, p.phone].some((v) => v?.toLowerCase().includes(q.toLowerCase())));
  function exportCsv() {
    const lines = [['Student', 'Grade', 'Parent', 'Email', 'Phone', 'Location', 'Signed up', 'Enrolled in']];
    for (const { p, s } of shown) {
      const b = s ? en.rows.filter((e) => e.student_id === s.id && e.status === 'paid').map((e) => ba.rows.find((x) => x.id === e.batch_id)?.name).join('; ') : '';
      lines.push([s?.full_name ?? '', s?.grade ?? '', p.full_name, p.email, p.phone ?? '', p.location ?? '', day(p.created_at), b]);
    }
    const csv = lines.map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'stembridge-students.csv';
    a.click();
  }
  return (
    <>
      <PTop title="Students" eyebrow={`${rows.length} sign-ups`} right={<div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
        <label className="p-field">Search<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, parent, email, phone" /></label>
        <button className="p-btn light" onClick={exportCsv}>Export CSV</button>
      </div>} />
      <div className="p-card p-wrap">
        <table className="p-table">
          <thead><tr><th>Student</th><th>Grade</th><th>Parent</th><th>Contact</th><th>Enrolments</th></tr></thead>
          <tbody>
            {shown.map(({ p, s }) => {
              const mine = s ? en.rows.filter((e) => e.student_id === s.id) : [];
              const isNew = new Date(p.created_at).getTime() > weekAgo;
              return (
                <tr key={p.id}>
                  <td>{s ? <strong style={{ fontWeight: 500 }}>{s.full_name}</strong> : <span className="tag warn">Student details missing</span>} {isNew && <span className="tag new">New</span>}</td>
                  <td>{s ? `${s.grade}${s.school_board ? ` · ${s.school_board}` : ''}` : '—'}</td>
                  <td>{p.full_name}<div className="p-muted" style={{ fontSize: 12 }}>{p.location} · signed up {day(p.created_at)}</div></td>
                  <td style={{ fontSize: 13 }}>{p.email}<br />{p.phone}</td>
                  <td>{mine.length === 0 ? <span className="p-muted">—</span> : mine.map((e) => <div key={e.id} style={{ fontSize: 13, marginBottom: 4 }}>{ba.rows.find((b) => b.id === e.batch_id)?.name} <StatusTag s={e.status} /></div>)}</td>
                </tr>
              );
            })}
            {!pr.loading && shown.length === 0 && <tr><td colSpan={5} className="p-muted">No sign-ups yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}


// ---------- Fees ----------
const numOrNull = (v: string) => (v.trim() === '' ? null : Number(v));
function FeeRow({ b, stat, onSaved, taken }: { b: Batch; stat: string; onSaved: () => void; taken: { batch_id: string; subject: string | null; taken: number }[] }) {
  const init = () => ({
    subjects: b.subjects.join(', '), max: String(b.max_subjects),
    inr: [0, 1, 2, 3].map((i) => (b.price_inr?.[i] != null ? String(b.price_inr[i]) : '')),
    usd: [0, 1, 2, 3].map((i) => (b.price_usd?.[i] != null ? String(b.price_usd[i]) : '')),
    wasInr: b.list_price_inr != null ? String(b.list_price_inr) : '', wasUsd: b.list_price_usd != null ? String(b.list_price_usd) : '',
    unitInr: b.unit_inr, unitUsd: b.unit_usd, noteInr: b.note_inr ?? '', noteUsd: b.note_usd ?? '',
    indiaOnly: b.india_only, enquiryOnly: b.enquiry_only, open: b.registration_open, seats: b.seats != null ? String(b.seats) : '',
    durations: (b.durations?.length ? b.durations : [1]).join(', '), programMonths: b.program_months != null ? String(b.program_months) : '',
    pathway: b.pathway, pathwayMonths: b.pathway_months != null ? String(b.pathway_months) : '10',
    classes: b.classes_per_subject != null ? String(b.classes_per_subject) : '',
    subjectSeats: Object.fromEntries(Object.entries(b.subject_seats ?? {}).map(([k, v]) => [k, String(v)])) as Record<string, string>,
  });
  const [f, setF] = useState(init);
  const [msg, setMsg] = useState('');
  const set = <K extends keyof ReturnType<typeof init>>(k: K, v: ReturnType<typeof init>[K]) => { setF((x) => ({ ...x, [k]: v })); setMsg(''); };
  const subj = f.subjects.split(',').map((x) => x.trim()).filter(Boolean);
  const max = Number(f.max);
  const slots = Math.max(1, max);
  const label = (i: number) => (max === 0 ? 'Price' : subj.length === 2 && max === 2 ? (i === 0 ? 'One subject' : 'Both (combo)') : `${i + 1} subject${i ? 's' : ''}`);
  const hasInr = f.inr.slice(0, slots).some((v) => v !== '');
  const hasUsd = !f.indiaOnly && f.usd.slice(0, slots).some((v) => v !== '');
  const state = f.enquiryOnly && !hasInr && !hasUsd ? ['ok', 'Enquiry only, no price'] : f.indiaOnly ? (hasInr ? ['ok', 'India only · ₹ set'] : ['bad', 'No price']) : hasInr && hasUsd ? ['ok', '₹ and $ set'] : hasInr ? ['warn', '₹ only'] : hasUsd ? ['warn', '$ only'] : ['bad', 'No price'];
  async function save() {
    setMsg('');
    const arr = (xs: string[]) => { const out = xs.slice(0, slots).map(numOrNull); return out.every((x) => x == null) ? null : out; };
    const inr = arr(f.inr); const usd = f.indiaOnly ? null : arr(f.usd);
    if ([...(inr ?? []), ...(usd ?? [])].some((x) => x == null || !(x > 0))) return setMsg('Fill every price box for a currency, or leave that currency empty.');
    if (max > subj.length) return setMsg('Subjects allowed cannot be more than the subjects listed.');
    const durs = [...new Set(f.durations.split(',').map((x) => Number(x.trim())).filter((n) => Number.isInteger(n) && n >= 1 && n <= 36))].sort((x, y) => x - y);
    if (durs.length === 0) return setMsg('Payment durations must be whole numbers of months, e.g. 1, 3, 5.');
    const res = await supabase.from('batches').update({
      subjects: subj, max_subjects: max, price_inr: inr, price_usd: usd,
      list_price_inr: numOrNull(f.wasInr), list_price_usd: numOrNull(f.wasUsd),
      unit_inr: f.unitInr.trim() || 'month', unit_usd: f.unitUsd.trim() || 'month',
      note_inr: f.noteInr.trim() || null, note_usd: f.noteUsd.trim() || null,
      india_only: f.indiaOnly, enquiry_only: f.enquiryOnly, registration_open: f.open, seats: f.seats ? Number(f.seats) : null,
      durations: durs, program_months: f.programMonths ? Number(f.programMonths) : null,
      classes_per_subject: f.classes ? Number(f.classes) : null,
      subject_seats: Object.fromEntries(subj.filter((x) => (f.subjectSeats[x] ?? '').trim() !== '').map((x) => [x, Math.max(0, Number(f.subjectSeats[x]))])),
      pathway: f.pathway && subj.length > max && max > 0, pathway_months: f.pathway ? Number(f.pathwayMonths) || 10 : null,
    }).eq('id', b.id);
    if (res.error) return setMsg(`Could not save: ${res.error.message}`);
    setMsg('Saved.');
    onSaved();
  }
  return (
    <div style={{ borderTop: '2px solid #101828', padding: '16px 0' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
        <div><strong style={{ fontSize: 16 }}>{b.name}</strong><div className="p-muted" style={{ fontSize: 13 }}>{[b.audience, b.schedule, b.start_date ? `Starts ${day(b.start_date)}` : null].filter(Boolean).join(' · ') || 'No schedule set'}</div></div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}><span className={`tag ${state[0]}`}>{state[1]}</span><span className="p-muted" style={{ fontSize: 13 }}>{stat}</span></div>
      </div>
      <div className="p-form">
        <label className="p-field">Subjects (comma separated)<input value={f.subjects} onChange={(e) => set('subjects', e.target.value)} placeholder="e.g. Mathematics, Science" /></label>
        <label className="p-field">Subjects a student can pick<select value={f.max} onChange={(e) => set('max', e.target.value)}>{[0, 1, 2, 3, 4].map((n) => <option key={n} value={n}>{n === 0 ? 'No subject choice (single price)' : `Up to ${n}`}</option>)}</select></label>
        <label className="p-field">Status<select value={f.enquiryOnly ? 'enquiry' : f.open ? 'open' : 'closed'} onChange={(e) => { set('enquiryOnly', e.target.value === 'enquiry'); set('open', e.target.value !== 'closed'); }}><option value="open">Open for registration</option><option value="enquiry">Enquiry only (price shown, no payment)</option><option value="closed">Closed</option></select></label>
        <label className="p-field">Slots for the whole program<input type="number" min={0} value={f.seats} onChange={(e) => set('seats', e.target.value)} placeholder="Not shown" /></label>
        <label className="p-field">Classes per subject per month (optional)<input type="number" min={1} max={60} value={f.classes} onChange={(e) => set('classes', e.target.value)} placeholder="e.g. 11" /></label>
        {max === 0 && (<>
          <label className="p-field">Original price ₹, shown struck through (optional)<input type="number" min={0} value={f.wasInr} onChange={(e) => set('wasInr', e.target.value)} placeholder="No discount" /></label>
          <label className="p-field">Original price $, shown struck through (optional)<input type="number" min={0} value={f.wasUsd} onChange={(e) => set('wasUsd', e.target.value)} placeholder="No discount" /></label>
        </>)}
        <label className="p-field">Payment durations, in months<input value={f.durations} onChange={(e) => set('durations', e.target.value)} placeholder="1, 3, 5" /></label>
        <label className="p-field">Program length in months (optional)<input type="number" min={1} max={36} value={f.programMonths} onChange={(e) => set('programMonths', e.target.value)} placeholder="e.g. 5" /></label>
        {subj.length > max && max > 0 && (
          <label className="p-field">All-subject pathway<select value={f.pathway ? 'on' : 'off'} onChange={(e) => set('pathway', e.target.value === 'on')}><option value="off">Not offered</option><option value="on">{`Offered: all ${subj.length}, two phases of ${max}`}</option></select></label>
        )}
        {f.pathway && subj.length > max && max > 0 && (
          <label className="p-field">Pathway length in months<input type="number" min={2} max={36} value={f.pathwayMonths} onChange={(e) => set('pathwayMonths', e.target.value)} /></label>
        )}
      </div>
      {subj.length > 0 && (
        <div className="p-form" style={{ marginTop: 10 }}>
          <p className="p-muted full" style={{ margin: 0, fontSize: 13 }}>Slots per subject (optional; leave empty to use only the program slots)</p>
          {subj.map((x) => (
            <label key={x} className="p-field">{x}<input type="number" min={0} value={f.subjectSeats[x] ?? ''} onChange={(e) => set('subjectSeats', { ...f.subjectSeats, [x]: e.target.value })} placeholder="Not set" /></label>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
        {(() => {
          const t = (sub: string | null) => taken.find((r) => r.batch_id === b.id && r.subject === sub)?.taken ?? 0;
          const chips: [string, number, number][] = [];
          if (b.seats != null) chips.push(['Program', b.seats, t(null)]);
          Object.entries(b.subject_seats ?? {}).forEach(([k, v]) => chips.push([k, v, t(k)]));
          return chips.map(([k, cap, used]) => <span key={k} className={`tag ${cap - used <= 0 ? 'bad' : cap - used <= 3 ? 'warn' : 'ok'}`}>{k}: {Math.max(0, cap - used)} of {cap} available ({used} enrolled)</span>);
        })()}
      </div>
      <p className="p-muted" style={{ fontSize: 12, margin: '8px 0 0' }}>Slots shown on the website = the number set here minus students with a confirmed payment. Amount payable = monthly fee × months chosen (no discount). The pathway uses the {max}-subject monthly price in both phases.</p>
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px,100%),1fr))', marginTop: 12 }}>
        <fieldset style={{ border: '2px dashed #101828', borderRadius: 14, padding: 14, margin: 0 }}>
          <legend style={{ fontWeight: 700, padding: '0 6px' }}>India (₹)</legend>
          <div className="p-form">
            {Array.from({ length: slots }, (_, i) => <label key={i} className="p-field">{label(i)}<input type="number" min={1} step="0.01" value={f.inr[i]} onChange={(e) => set('inr', f.inr.map((v, j) => (j === i ? e.target.value : v)))} /></label>)}
            <label className="p-field">Charged per<input value={f.unitInr} maxLength={60} onChange={(e) => set('unitInr', e.target.value)} placeholder="month" /></label>
            <label className="p-field full">Note for Indian visitors<input value={f.noteInr} maxLength={200} onChange={(e) => set('noteInr', e.target.value)} placeholder="e.g. 11 classes per month per subject" /></label>
          </div>
        </fieldset>
        <fieldset style={{ border: '2px dashed #101828', borderRadius: 14, padding: 14, margin: 0, opacity: f.indiaOnly ? 0.55 : 1 }}>
          <legend style={{ fontWeight: 700, padding: '0 6px' }}>Outside India ($)</legend>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, fontWeight: 600, marginBottom: 10, opacity: 1 }}><input type="checkbox" checked={f.indiaOnly} onChange={(e) => set('indiaOnly', e.target.checked)} /> India only (hide from international visitors)</label>
          {!f.indiaOnly && <div className="p-form">
            {Array.from({ length: slots }, (_, i) => <label key={i} className="p-field">{label(i)}<input type="number" min={1} step="0.01" value={f.usd[i]} onChange={(e) => set('usd', f.usd.map((v, j) => (j === i ? e.target.value : v)))} /></label>)}
            <label className="p-field">Charged per<input value={f.unitUsd} maxLength={60} onChange={(e) => set('unitUsd', e.target.value)} placeholder="month" /></label>
            <label className="p-field full">Note for international visitors<input value={f.noteUsd} maxLength={200} onChange={(e) => set('noteUsd', e.target.value)} placeholder="e.g. 11 classes per month per subject" /></label>
          </div>}
        </fieldset>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 12 }}><button type="button" className="p-btn" onClick={() => void save()}>Save fees</button>{msg && <span className="p-muted">{msg}</span>}</div>
    </div>
  );
}

export function AdminFees() {
  const ba = useTable<Batch>('batches', 'sort', true);
  const en = useTable<Enrolment>('enrolments');
  const paid = en.rows.filter((e) => e.status === 'paid');
  const ready = ba.rows.filter((b) => b.price_inr?.length && (b.india_only || b.price_usd?.length)).length;
  const [taken, setTaken] = useState<{ batch_id: string; subject: string | null; taken: number }[]>([]);
  useEffect(() => { void supabase.rpc('batch_availability').then(({ data }) => setTaken((data as typeof taken) ?? [])); }, [en.rows.length]);
  return (
    <>
      <PTop eyebrow={`${ready} of ${ba.rows.length} batches fully priced`} title="Fees and slots" right={<Link className="p-btn light" to="/admin/batches">Add or edit batches</Link>} />
      <div className="p-card" style={{ marginBottom: 16 }}>
        <h2>How pricing works</h2>
        <p className="p-muted">Each batch has separate Indian (₹) and international ($) prices; dollars are never converted from rupees. Visitors are detected by location and only ever see their own currency (they can correct it if travelling). Prices are set by how many subjects are chosen, so a combo is simply the two-subject price. Mark a batch "India only" to hide it from international visitors, or "Enquiry only" to show its price without online payment.</p>
        <p className="p-muted" style={{ marginTop: 8 }}>Dollar payments need international payments switched on in your Razorpay account.</p>
      </div>
      <div style={{ display: 'grid', gap: 16 }}>
        {Object.entries(PROGRAM_NAMES).map(([slug, name]) => {
          const list = ba.rows.filter((b) => b.program_slug === slug);
          return (
            <div className="p-card" key={slug}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
                <h2 style={{ margin: 0 }}>{name}</h2>
                <span className="p-muted" style={{ fontSize: 13 }}>{list.length} batch{list.length === 1 ? '' : 'es'}</span>
              </div>
              {list.length === 0 ? (
                <p className="p-muted" style={{ marginTop: 12 }}>No batch yet. Add one in <Link to="/admin/batches">Programs and batches</Link>, then set its prices here.</p>
              ) : list.map((b) => {
                const mine = paid.filter((e) => e.batch_id === b.id);
                return <FeeRow key={b.id} b={b} taken={taken} onSaved={() => void ba.reload()} stat={mine.length ? `${mine.length} paid · ${collected(mine)}` : 'No payments yet'} />;
              })}
            </div>
          );
        })}
      </div>
    </>
  );
}

// ---------- Programs & batches ----------
export function AdminBatches() {
  const ba = useTable<Batch>('batches', 'sort', true);
  const en = useTable<Enrolment>('enrolments');
  const [edit, setEdit] = useState<Batch | 'new' | null>(null);
  const [err, setErr] = useState('');
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = fd(e);
    const row = {
      program_slug: v.program_slug, name: v.name.trim(), audience: orNull(v.audience), schedule: orNull(v.schedule),
      start_date: orNull(v.start_date), seats: v.seats ? Number(v.seats) : null,
      registration_open: v.registration_open === 'on', sort: Number(v.sort || 0),
    };
    const res = edit === 'new' ? await supabase.from('batches').insert(row) : await supabase.from('batches').update(row).eq('id', (edit as Batch).id);
    if (res.error) return setErr(res.error.message);
    setErr('');
    setEdit(null);
    await ba.reload();
  }
  const b = edit === 'new' ? null : edit;
  return (
    <>
      <PTop title="Programs & batches" right={<button className="p-btn" onClick={() => setEdit('new')}>+ New batch</button>} />
      <p className="p-muted" style={{ marginBottom: 16, maxWidth: 640 }}>Each batch has its own fee. Parents can pay only when a batch is open for registration and has a fee. Leave the fee empty to show "Fee coming soon".</p>
      {edit && (
        <form className="p-card p-form" style={{ marginBottom: 16 }} onSubmit={save} key={b?.id ?? 'new'}>
          <h2 className="full" style={{ margin: 0 }}>{b ? 'Edit batch' : 'New batch'}</h2>
          <label className="p-field">Program
            <select name="program_slug" defaultValue={b?.program_slug ?? 'foundation'}>{Object.entries(PROGRAM_NAMES).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>
          </label>
          <label className="p-field">Batch name<input name="name" required maxLength={120} defaultValue={b?.name} placeholder="e.g. Foundation · Winter Batch 2027" /></label>
          <label className="p-field">Who it's for<input name="audience" maxLength={80} defaultValue={b?.audience ?? ''} placeholder="e.g. Grades 4–7" /></label>
          <label className="p-field">Schedule<input name="schedule" maxLength={200} defaultValue={b?.schedule ?? ''} placeholder="e.g. Mon, Wed, Fri · 5 pm IST" /></label>
          <label className="p-field">Start date<input name="start_date" type="date" defaultValue={b?.start_date ?? ''} /></label>
          <label className="p-field">Seats (optional)<input name="seats" type="number" min={1} max={500} defaultValue={b?.seats ?? ''} /></label>
          <p className="p-muted full" style={{ margin: 0, fontSize: 13 }}>Subjects and prices are set on the <Link to="/admin/fees">Fees</Link> page.</p>
          <label className="p-field">Order on page<input name="sort" type="number" defaultValue={b?.sort ?? 0} /></label>
          <label className="p-field" style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><input name="registration_open" type="checkbox" defaultChecked={b?.registration_open ?? true} style={{ minHeight: 0, width: 18, height: 18 }} /> Open for registration</label>
          {err && <p className="notice-err full">{err}</p>}
          <div className="full" style={{ display: 'flex', gap: 8 }}><button className="p-btn">Save</button><button type="button" className="p-btn light" onClick={() => setEdit(null)}>Cancel</button></div>
        </form>
      )}
      <div className="p-card p-wrap">
        <table className="p-table">
          <thead><tr><th>Batch</th><th>Program</th><th>Starts</th><th>Fee</th><th>Enrolled</th><th>Registration</th><th></th></tr></thead>
          <tbody>{ba.rows.map((x) => {
            const n = en.rows.filter((e) => e.batch_id === x.id && e.status === 'paid').length;
            return (
              <tr key={x.id}>
                <td><strong style={{ fontWeight: 500 }}>{x.name}</strong><div className="p-muted" style={{ fontSize: 12 }}>{x.audience}</div></td>
                <td>{PROGRAM_NAMES[x.program_slug]}</td><td>{day(x.start_date)}</td>
                <td>{x.price_inr?.length ? `From ${inr(x.price_inr[0])}` : <span className="tag warn">₹ not set</span>}<br />{x.india_only ? <span className="p-muted" style={{ fontSize: 12 }}>India only</span> : x.price_usd?.length ? `From ${money(x.price_usd[0], 'USD')}` : <span className="tag warn">$ not set</span>}</td>
                <td>{n}{x.seats ? ` / ${x.seats}` : ''}</td>
                <td>{x.registration_open ? <span className="tag ok">Open</span> : <span className="tag">Closed</span>}</td>
                <td style={{ textAlign: 'right' }}><button className="p-btn light sm" onClick={() => setEdit(x)}>Edit</button></td>
              </tr>
            );
          })}</tbody>
        </table>
      </div>
    </>
  );
}

// ---------- Classes ----------
export function AdminClasses() {
  const ba = useTable<Batch>('batches', 'sort', true);
  const cl = useTable<ClassSession>('class_sessions', 'starts_at', true);
  const [batch, setBatch] = useState('');
  const [err, setErr] = useState('');
  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = fd(e);
    const repeat = Math.max(1, Math.min(30, Number(v.repeat || 1)));
    const start = new Date(v.starts_at);
    const rows = Array.from({ length: repeat }, (_, i) => ({
      batch_id: v.batch_id, subject: v.subject.trim(), title: orNull(v.title), duration_min: Number(v.duration_min || 60), join_url: orNull(v.join_url),
      starts_at: new Date(start.getTime() + i * 7 * 864e5).toISOString(),
    }));
    const { error } = await supabase.from('class_sessions').insert(rows);
    if (error) return setErr(error.message.includes('join_url') ? 'The class link must start with https://' : error.message);
    setErr('');
    form.reset();
    await cl.reload();
  }
  async function remove(id: string) {
    if (!confirm('Delete this class from the timetable?')) return;
    await supabase.from('class_sessions').delete().eq('id', id);
    await cl.reload();
  }
  const shown = cl.rows.filter((c) => (!batch || c.batch_id === batch) && new Date(c.starts_at).getTime() > Date.now() - 864e5);
  return (
    <>
      <PTop title="Classes" />
      <form className="p-card p-form" style={{ marginBottom: 16 }} onSubmit={add}>
        <h2 className="full" style={{ margin: 0 }}>Add a class</h2>
        <label className="p-field">Batch<BatchSelect batches={ba.rows} required /></label>
        <label className="p-field">Subject<input name="subject" required maxLength={60} placeholder="e.g. Mathematics" /></label>
        <label className="p-field">Topic (optional)<input name="title" maxLength={160} placeholder="e.g. Ratio and proportion" /></label>
        <label className="p-field">Date and time<input name="starts_at" type="datetime-local" required /></label>
        <label className="p-field">Minutes<input name="duration_min" type="number" min={10} max={300} defaultValue={60} /></label>
        <label className="p-field">Live class link<input name="join_url" type="url" placeholder="https://meet.google.com/…" /></label>
        <label className="p-field">Repeat weekly for<select name="repeat" defaultValue="1">{[1, 2, 4, 8, 12, 20].map((n) => <option key={n} value={n}>{n === 1 ? 'Just once' : `${n} weeks`}</option>)}</select></label>
        {err && <p className="notice-err full">{err}</p>}
        <div><button className="p-btn">Add to timetable</button></div>
      </form>
      <div className="p-card p-wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, marginBottom: 8 }}>
          <h2 style={{ margin: 0 }}>Upcoming</h2>
          <label className="p-field" style={{ minWidth: 220 }}>Batch<select value={batch} onChange={(e) => setBatch(e.target.value)}><option value="">All batches</option>{ba.rows.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></label>
        </div>
        <table className="p-table">
          <thead><tr><th>When</th><th>Batch</th><th>Subject</th><th>Topic</th><th>Link</th><th></th></tr></thead>
          <tbody>{shown.map((c) => (
            <tr key={c.id}><td>{dateTime(c.starts_at)}</td><td>{ba.rows.find((b) => b.id === c.batch_id)?.name}</td><td>{c.subject}</td><td>{c.title ?? '—'}</td>
              <td>{c.join_url ? <a href={c.join_url} target="_blank" rel="noreferrer">Open</a> : <span className="tag warn">Missing</span>}</td>
              <td style={{ textAlign: 'right' }}><button className="p-btn light sm" onClick={() => void remove(c.id)}>Delete</button></td></tr>
          ))}
          {shown.length === 0 && <tr><td colSpan={6} className="p-muted">No upcoming classes.</td></tr>}</tbody>
        </table>
      </div>
    </>
  );
}

// ---------- Progress ----------
export function AdminProgress() {
  const st = useTable<Student>('students', 'full_name', true);
  const en = useTable<Enrolment>('enrolments');
  const ba = useTable<Batch>('batches', 'sort', true);
  const pr = useTable<ProgressReport>('progress_reports');
  const [sid, setSid] = useState('');
  const [err, setErr] = useState('');
  const enrolledIds = useMemo(() => new Set(en.rows.filter((e) => e.status === 'paid').map((e) => e.student_id)), [en.rows]);
  const students = st.rows.filter((s) => enrolledIds.has(s.id));
  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = fd(e);
    const batch = en.rows.find((x) => x.student_id === sid && x.status === 'paid')?.batch_id ?? null;
    const { error } = await supabase.from('progress_reports').insert({ student_id: sid, batch_id: batch, month: Number(v.month), subject: v.subject.trim(), score: v.score ? Number(v.score) : null, feedback: orNull(v.feedback) });
    if (error) return setErr(error.message);
    setErr('');
    form.reset();
    await pr.reload();
  }
  const mine = pr.rows.filter((r) => r.student_id === sid);
  return (
    <>
      <PTop title="Progress" />
      <div className="p-card" style={{ marginBottom: 16 }}>
        <label className="p-field" style={{ maxWidth: 360 }}>Student
          <select value={sid} onChange={(e) => setSid(e.target.value)}>
            <option value="" disabled>Choose an enrolled student…</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.full_name} · {s.grade} · {ba.rows.find((b) => b.id === en.rows.find((x) => x.student_id === s.id && x.status === 'paid')?.batch_id)?.name}</option>)}
          </select>
        </label>
        {students.length === 0 && <p className="p-muted" style={{ marginTop: 10 }}>Students appear here once they are enrolled.</p>}
      </div>
      {sid && (
        <>
          <form className="p-card p-form" style={{ marginBottom: 16 }} onSubmit={add}>
            <h2 className="full" style={{ margin: 0 }}>Add a monthly result</h2>
            <label className="p-field">Month of program<select name="month" defaultValue="1">{[1, 2, 3, 4, 5, 6].map((m) => <option key={m} value={m}>Month {m}</option>)}</select></label>
            <label className="p-field">Subject<input name="subject" required maxLength={60} /></label>
            <label className="p-field">Score %<input name="score" type="number" min={0} max={100} step="0.5" /></label>
            <label className="p-field full">Feedback for parents<textarea name="feedback" maxLength={3000} /></label>
            {err && <p className="notice-err full">{err}</p>}
            <div><button className="p-btn">Save result</button></div>
          </form>
          <div className="p-card p-wrap">
            <table className="p-table">
              <thead><tr><th>Month</th><th>Subject</th><th>Score</th><th>Feedback</th><th></th></tr></thead>
              <tbody>{mine.map((r) => <tr key={r.id}><td>{r.month}</td><td>{r.subject}</td><td>{r.score ?? '—'}</td><td>{r.feedback ?? '—'}</td>
                <td style={{ textAlign: 'right' }}><button className="p-btn light sm" onClick={async () => { if (confirm('Delete this result?')) { await supabase.from('progress_reports').delete().eq('id', r.id); await pr.reload(); } }}>Delete</button></td></tr>)}
              {mine.length === 0 && <tr><td colSpan={5} className="p-muted">No results yet.</td></tr>}</tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

// ---------- Materials ----------
export function AdminMaterials() {
  const ba = useTable<Batch>('batches', 'sort', true);
  const ma = useTable<Material>('materials');
  const [err, setErr] = useState('');
  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = fd(e);
    const { error } = await supabase.from('materials').insert({ batch_id: orNull(v.batch_id), title: v.title.trim(), url: v.url.trim(), note: orNull(v.note) });
    if (error) return setErr(error.message.includes('url') ? 'The link must start with https://' : error.message);
    setErr('');
    form.reset();
    await ma.reload();
  }
  return (
    <>
      <PTop title="Materials" />
      <form className="p-card p-form" style={{ marginBottom: 16 }} onSubmit={add}>
        <h2 className="full" style={{ margin: 0 }}>Share a material</h2>
        <label className="p-field">Title<input name="title" required maxLength={160} placeholder="e.g. Fractions worksheet 1" /></label>
        <label className="p-field">Link<input name="url" type="url" required placeholder="https://drive.google.com/…" /></label>
        <label className="p-field">Who sees it<BatchSelect batches={ba.rows} all="All enrolled students" /></label>
        <label className="p-field">Note (optional)<input name="note" maxLength={500} /></label>
        {err && <p className="notice-err full">{err}</p>}
        <div><button className="p-btn">Share</button></div>
      </form>
      <p className="p-muted" style={{ marginBottom: 12, fontSize: 13 }}>Tip: upload files to Google Drive and share the link set to "Anyone with the link can view".</p>
      <div className="p-card p-wrap">
        <table className="p-table">
          <thead><tr><th>Title</th><th>For</th><th>Added</th><th></th></tr></thead>
          <tbody>{ma.rows.map((m) => <tr key={m.id}><td><a href={m.url} target="_blank" rel="noreferrer">{m.title}</a><div className="p-muted" style={{ fontSize: 12 }}>{m.note}</div></td><td>{m.batch_id ? ba.rows.find((b) => b.id === m.batch_id)?.name : 'All enrolled students'}</td><td>{day(m.created_at)}</td>
            <td style={{ textAlign: 'right' }}><button className="p-btn light sm" onClick={async () => { if (confirm('Remove this material?')) { await supabase.from('materials').delete().eq('id', m.id); await ma.reload(); } }}>Remove</button></td></tr>)}
          {ma.rows.length === 0 && <tr><td colSpan={4} className="p-muted">Nothing shared yet.</td></tr>}</tbody>
        </table>
      </div>
    </>
  );
}

// ---------- Announcements ----------
export function AdminAnnouncements() {
  const ba = useTable<Batch>('batches', 'sort', true);
  const an = useTable<Announcement>('announcements');
  const [err, setErr] = useState('');
  const [note, setNote] = useState('');
  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = fd(e);
    const { data, error } = await supabase.from('announcements').insert({ batch_id: orNull(v.batch_id), title: v.title.trim(), body: v.body.trim() }).select('id').single();
    if (error) return setErr(error.message);
    setErr('');
    form.reset();
    await an.reload();
    await sendEmail(data.id);
  }
  async function sendEmail(id: string) {
    setNote('Emailing families…');
    const { data, error } = await supabase.functions.invoke('announcement-email', { body: { id } });
    if (error) {
      let m = 'Posted, but the email could not be sent.';
      try { const j = await (error as { context?: Response }).context?.json(); if (j?.code === 'not_configured') m = 'Posted. Email is not switched on yet (add the RESEND_API_KEY secret in Supabase).'; else if (j?.error) m = `Posted, but the email failed: ${j.error}`; } catch { /* keep default */ }
      setNote(m);
    } else setNote(`Posted and emailed to ${data?.sent ?? 0} ${data?.sent === 1 ? 'family' : 'families'}.`);
    await an.reload();
  }
  return (
    <>
      <PTop title="Announcements" />
      <form className="p-card p-form" style={{ marginBottom: 16 }} onSubmit={add}>
        <h2 className="full" style={{ margin: 0 }}>Post an announcement</h2>
        <label className="p-field">Title<input name="title" required maxLength={160} /></label>
        <label className="p-field">Who sees it<BatchSelect batches={ba.rows} all="Every parent with an account" /></label>
        <label className="p-field full">Message<textarea name="body" required maxLength={3000} /></label>
        {err && <p className="notice-err full">{err}</p>}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><button className="p-btn">Post and email</button>{note && <span className="p-muted">{note}</span>}</div>
      </form>
      <div style={{ display: 'grid', gap: 10 }}>
        {an.rows.map((a) => (
          <div key={a.id} className="p-card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <strong style={{ fontWeight: 600 }}>{a.title}</strong> <span className="p-muted" style={{ fontSize: 12 }}>· {a.batch_id ? ba.rows.find((b) => b.id === a.batch_id)?.name : 'Everyone'} · {day(a.created_at)} · {a.emailed_at ? `Emailed to ${a.emailed_count ?? 0}` : 'Not emailed'}</span>
              <p className="p-muted" style={{ marginTop: 6 }}>{a.body}</p>
            </div>
            {!a.emailed_at && <button className="p-btn light sm" onClick={() => sendEmail(a.id)}>Email now</button>}
            <button className="p-btn light sm" onClick={async () => { if (confirm('Delete this announcement?')) { await supabase.from('announcements').delete().eq('id', a.id); await an.reload(); } }}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}

// ---------- Payments ----------
export function AdminPayments() {
  const pa = useTable<Payment>('payments');
  const en = useTable<Enrolment>('enrolments');
  const ba = useTable<Batch>('batches', 'sort', true);
  const st = useTable<Student>('students');
  const pr = useTable<Profile>('profiles');
  const [f, setF] = useState<'paid' | 'all'>('paid');
  const [q, setQ] = useState('');
  const rows = pa.rows.filter((p) => (f === 'all' ? p.status !== 'created' : p.status === 'paid')).filter((p) => {
    if (!q) return true;
    const e = en.rows.find((x) => x.id === p.enrolment_id);
    const s = st.rows.find((x) => x.id === e?.student_id);
    const par = pr.rows.find((x) => x.id === p.parent_id);
    return [p.receipt_no, p.razorpay_payment_id, p.razorpay_order_id, s?.full_name, par?.full_name, par?.email].some((v) => v?.toLowerCase().includes(q.toLowerCase()));
  });
  return (
    <>
      <PTop title="Payments" eyebrow={`${collected(pa.rows.filter((p) => p.status === 'paid'))} collected in total`} right={
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          <label className="p-field">Search<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, receipt, payment ID" /></label>
          <label className="p-field">Show<select value={f} onChange={(e) => setF(e.target.value as 'paid' | 'all')}><option value="paid">Paid</option><option value="all">Paid and failed</option></select></label>
        </div>
      } />
      <div className="p-card p-wrap">
        <table className="p-table">
          <thead><tr><th>Date</th><th>Receipt</th><th>Student</th><th>Parent</th><th>Batch</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>{rows.map((p) => {
            const e = en.rows.find((x) => x.id === p.enrolment_id);
            const s = st.rows.find((x) => x.id === e?.student_id);
            const par = pr.rows.find((x) => x.id === p.parent_id);
            return (
              <tr key={p.id}><td>{day(p.paid_at ?? p.created_at)}</td><td style={{ fontSize: 13 }}>{p.receipt_no ?? '—'}<div className="p-muted" style={{ fontSize: 11 }}>{p.razorpay_payment_id}</div></td><td>{s?.full_name}</td>
                <td style={{ fontSize: 13 }}>{par?.full_name}<div className="p-muted" style={{ fontSize: 12 }}>{par?.email}</div></td><td>{ba.rows.find((b) => b.id === e?.batch_id)?.name}{e && (e.subjects?.length || e.months > 1) ? <div className="p-muted" style={{ fontSize: 12 }}>{[e.pathway ? `All subjects · Phase 1: ${e.phase1.join(' + ')} · Phase 2: ${e.phase2.join(' + ')}` : e.subjects.join(' + '), e.months > 1 ? `${e.months} months` : ''].filter(Boolean).join(' · ')}</div> : null}</td><td><strong>{money(p.amount_inr, p.currency)}</strong></td><td><StatusTag s={p.status} /></td></tr>
            );
          })}
          {rows.length === 0 && <tr><td colSpan={7} className="p-muted">No payments yet.</td></tr>}</tbody>
        </table>
      </div>
      <p className="p-muted" style={{ marginTop: 12, fontSize: 13 }}>Refunds are issued from your Razorpay dashboard.</p>
    </>
  );
}

// ---------- All accounts ----------
export function AdminUsers() {
  const pr = useTable<Profile>('profiles');
  const [q, setQ] = useState('');
  const shown = pr.rows.filter((u) => !q || [u.full_name, u.email, u.phone ?? '', u.location ?? ''].some((v) => v.toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <PTop title="All accounts" eyebrow={`${pr.rows.length} registered`} right={<label className="p-field">Search<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, email, phone, location" /></label>} />
      <div className="p-card p-wrap">
        <table className="p-table">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Location</th><th>Joined</th></tr></thead>
          <tbody>{shown.map((u) => <tr key={u.id}><td>{u.full_name}</td><td>{u.email}</td><td>{u.phone ?? '—'}</td><td>{u.location ?? '—'}</td><td>{day(u.created_at)}</td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}

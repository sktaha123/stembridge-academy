import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { PROGRAM_NAMES, dateTime, day, inr, type Announcement, type ClassSession, type Enquiry, type EnquiryMessage, type Material, type ProgressReport, type Student } from '../lib/db';
import { useAuth } from '../auth/AuthProvider';
import PortalShell, { PTop, StatusTag } from './PortalShell';
import { useFamily } from './useFamily';
import { Obj } from '../site/ui';

type Fam = ReturnType<typeof useFamily> & {
  sel: string;
  setSel: (id: string) => void;
  sessions: ClassSession[];
  reports: ProgressReport[];
  materials: Material[];
  news: Announcement[];
  unread: number;
};
const useFam = () => useOutletContext<Fam>();
const TONES = ['so', 'sp', 'sb', 'sc'];

export function DashboardLayout() {
  const fam = useFamily();
  const [sel, setSel] = useState('');
  const [sessions, setSessions] = useState<ClassSession[]>([]);
  const [reports, setReports] = useState<ProgressReport[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [news, setNews] = useState<Announcement[]>([]);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!sel && fam.students.length) setSel(fam.students[0].id);
  }, [fam.students, sel]);

  useEffect(() => {
    void supabase.rpc('claim_my_enquiries');
    const from = new Date(Date.now() - 30 * 864e5).toISOString();
    Promise.all([
      supabase.from('class_sessions').select('*').gte('starts_at', from).order('starts_at').limit(200),
      supabase.from('progress_reports').select('*').order('month'),
      supabase.from('materials').select('*').order('created_at', { ascending: false }),
      supabase.from('announcements').select('*').order('created_at', { ascending: false }).limit(20),
    ]).then(([s, r, m, n]) => {
      setSessions((s.data as ClassSession[]) ?? []);
      setReports((r.data as ProgressReport[]) ?? []);
      setMaterials((m.data as Material[]) ?? []);
      setNews((n.data as Announcement[]) ?? []);
    });
  }, [fam.enrolments.length]);

  useEffect(() => {
    supabase.from('enquiry_messages').select('id', { count: 'exact', head: true }).eq('sender', 'admin')
      .gte('created_at', localStorage.getItem('sb_msgs_seen') ?? '1970-01-01')
      .then(({ count }) => setUnread(count ?? 0), () => setUnread(0));
  }, []);

  const ctx: Fam = { ...fam, sel, setSel, sessions, reports, materials, news, unread };
  return (
    <PortalShell
      nav={[
        { to: '/dashboard', label: 'Overview', end: true },
        { to: '/dashboard/classes', label: 'My classes' },
        { to: '/dashboard/progress', label: 'Progress' },
        { to: '/dashboard/materials', label: 'Materials' },
        { to: '/dashboard/payments', label: 'Payments' },
        { to: '/dashboard/messages', label: 'Messages', badge: unread },
        { to: '/dashboard/profile', label: 'Profile' },
      ]}
      help={<><strong style={{ display: 'block', marginBottom: 4 }}>Need help?</strong><a href="https://wa.me/918169872466" target="_blank" rel="noreferrer">WhatsApp the academy</a></>}
      outletContext={ctx}
    />
  );
}

function StudentSwitch() {
  const { students, sel, setSel } = useFam();
  if (students.length < 2) return null;
  return (
    <div className="p-switch" role="tablist" aria-label="Student">
      {students.map((s, i) => (
        <button key={s.id} role="tab" aria-selected={s.id === sel} className={`p-chip${s.id === sel ? ' on' : ''}`} onClick={() => setSel(s.id)}>
          <span className={`dot ${TONES[i % 4]}`} aria-hidden="true" />{s.full_name} <span style={{ opacity: 0.6, fontWeight: 400 }}>{s.grade}</span>
        </button>
      ))}
      <Link to="/dashboard/profile" className="p-chip" style={{ paddingLeft: 16 }}>+ Add student</Link>
    </div>
  );
}

/** Batches the selected student is enrolled (paid) in. */
function useSelected() {
  const f = useFam();
  const student = f.students.find((s) => s.id === f.sel);
  const enrolled = f.enrolments.filter((e) => e.student_id === f.sel && e.status === 'paid');
  const batchIds = new Set(enrolled.map((e) => e.batch_id));
  const batches = f.batches.filter((b) => batchIds.has(b.id));
  const sessions = f.sessions.filter((s) => batchIds.has(s.batch_id));
  return { ...f, student, enrolled, batches, batchIds, sessions };
}

function NotEnrolled() {
  return (
    <div className="p-card" style={{ position: 'relative', overflow: 'hidden', padding: 36 }}>
      <Obj name="books" style={{ right: 24, top: 18, width: 110 }} />
      <h2 style={{ fontSize: 22 }}>No enrolments yet</h2>
      <p className="p-muted" style={{ maxWidth: 440 }}>Once you enrol in a program, your classes, progress, materials and receipts will appear here.</p>
      <Link className="p-btn" style={{ marginTop: 18 }} to="/programs">Explore programs</Link>
    </div>
  );
}

export function Overview() {
  const { profile } = useAuth();
  const f = useSelected();
  const now = Date.now();
  const next = f.sessions.find((s) => new Date(s.starts_at).getTime() + s.duration_min * 60e3 > now);
  const week = f.sessions.filter((s) => { const t = new Date(s.starts_at).getTime(); return t > now && t < now + 7 * 864e5; }).slice(0, 5);
  const mine = f.reports.filter((r) => r.student_id === f.sel);
  const latest = useMemo(() => {
    const m = new Map<string, ProgressReport>();
    for (const r of mine) if (r.score != null) m.set(r.subject, r);
    return [...m.values()];
  }, [mine]);
  const main = f.batches[0];
  const monthsIn = main?.start_date ? Math.min(5, Math.max(0, Math.floor((now - new Date(main.start_date).getTime()) / (30.4 * 864e5)) + 1)) : null;
  const news = f.news.filter((n) => !n.batch_id || f.batchIds.has(n.batch_id)).slice(0, 3);
  const hour = new Date().getHours();

  if (f.loading) return <p className="p-muted">Loading…</p>;
  return (
    <>
      <PTop eyebrow={hour < 12 ? 'Good morning,' : hour < 17 ? 'Good afternoon,' : 'Good evening,'} title={profile?.full_name ?? ''} />
      <StudentSwitch />
      {f.enrolled.length === 0 ? <NotEnrolled /> : (
        <div style={{ display: 'grid', gap: 16 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <div className="p-card" style={{ flex: '2 1 420px', background: 'linear-gradient(140deg,#EEE9DF,#E6E1D7 45%,#DCE2EC)', position: 'relative', overflow: 'hidden', minHeight: 200 }}>
              <span className="hide-sm">
                <Obj name="pencil" style={{ right: '22%', top: 14, width: 64 }} r={-20} />
                <Obj name="books" style={{ right: 20, bottom: 10, width: 110 }} />
              </span>
              <span className="tag" style={{ background: 'rgba(255,255,255,.75)' }}>Enrolled · {main ? PROGRAM_NAMES[main.program_slug] : ''}{f.student ? ` · ${f.student.grade}` : ''}</span>
              {next ? (
                <>
                  <h2 style={{ fontSize: 'clamp(22px,2.4vw,30px)', letterSpacing: '-0.03em', margin: '16px 0 6px', maxWidth: 380 }}>Next live class: {next.title ?? next.subject}</h2>
                  <p className="p-muted" style={{ color: '#3B3D42' }}>{dateTime(next.starts_at)} · {next.subject} · {next.duration_min} min</p>
                  <div style={{ display: 'flex', gap: 8, marginTop: 18, position: 'relative' }}>
                    {next.join_url ? <a className="p-btn" href={next.join_url} target="_blank" rel="noreferrer">Join class</a> : <span className="p-btn" aria-disabled="true" style={{ opacity: 0.5 }}>Link coming soon</span>}
                    <Link className="p-btn light" to="/dashboard/classes">Full schedule</Link>
                  </div>
                </>
              ) : (
                <>
                  <h2 style={{ fontSize: 26, letterSpacing: '-0.03em', margin: '16px 0 6px', maxWidth: 380 }}>Your timetable is on its way</h2>
                  <p className="p-muted" style={{ color: '#3B3D42', maxWidth: 360 }}>The academy will add class times and the live class link here before the batch starts.</p>
                </>
              )}
            </div>
            <div className="p-card p-dark" style={{ flex: '1 1 240px' }}>
              <p className="p-muted" style={{ color: '#A3A5AB', fontSize: 13 }}>Program progress</p>
              {monthsIn != null ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 14 }}>
                  <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="38" fill="none" stroke="#2E2F34" strokeWidth="12" /><circle cx="48" cy="48" r="38" fill="none" stroke="#8F6BFF" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(monthsIn / 5) * 238.8} 238.8`} transform="rotate(-90 48 48)" /></svg>
                  <div><p style={{ margin: 0, fontSize: 34, fontWeight: 600 }}>{monthsIn}</p><p className="p-muted" style={{ color: '#A3A5AB' }}>of 5 months</p></div>
                </div>
              ) : <p style={{ marginTop: 14, color: '#C7C8CC', fontSize: 14 }}>Starts soon. Progress appears once the batch begins.</p>}
              <p className="p-muted" style={{ color: '#A3A5AB', marginTop: 16, fontSize: 13 }}>{f.batches.map((b) => b.name).join(', ')}</p>
            </div>
          </div>

          <div className="p-grid">
            <div className="p-card">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><h2>Subject progress</h2><span className="p-muted" style={{ fontSize: 12 }}>Last monthly test</span></div>
              {latest.length === 0 ? <p className="p-muted">Scores appear after the first monthly test.</p> : latest.map((r, i) => (
                <div key={r.subject} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span>{r.subject}</span><strong>{r.score}%</strong></div>
                  <div style={{ height: 8, borderRadius: 4, background: '#F0F1EE', marginTop: 6 }}><div style={{ width: `${r.score}%`, height: 8, borderRadius: 4, background: ['#1F8A70', '#2A56F5', '#C27A1A', '#2F6FE0'][i % 4] }} /></div>
                </div>
              ))}
              <Link to="/dashboard/progress" style={{ fontSize: 13, fontWeight: 500 }}>View progress report →</Link>
            </div>
            <div className="p-card">
              <h2>This week</h2>
              {week.length === 0 ? <p className="p-muted">No classes in the next 7 days.</p> : week.map((s) => (
                <div key={s.id} style={{ display: 'flex', gap: 12, alignItems: 'center', background: '#F7F8F6', borderRadius: 14, padding: 10, marginBottom: 8 }}>
                  <span style={{ width: 44, textAlign: 'center', fontSize: 11, fontWeight: 600, lineHeight: 1.2 }}>{new Date(s.starts_at).toLocaleDateString('en-IN', { weekday: 'short' }).toUpperCase()}<br /><span style={{ fontSize: 16 }}>{new Date(s.starts_at).getDate()}</span></span>
                  <span style={{ fontSize: 14 }}><strong style={{ fontWeight: 500, display: 'block' }}>{s.title ?? s.subject}</strong><span className="p-muted" style={{ fontSize: 12 }}>{s.subject} · {new Date(s.starts_at).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}</span></span>
                </div>
              ))}
            </div>
            <div className="p-card">
              <h2>Announcements</h2>
              {news.length === 0 ? <p className="p-muted">Nothing new right now.</p> : news.map((n) => (
                <div key={n.id} style={{ marginBottom: 14 }}>
                  <strong style={{ fontSize: 14, fontWeight: 600 }}>{n.title}</strong>
                  <p className="p-muted" style={{ fontSize: 13 }}>{n.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function Classes() {
  const f = useSelected();
  const now = Date.now();
  const upcoming = f.sessions.filter((s) => new Date(s.starts_at).getTime() + s.duration_min * 60e3 > now);
  const past = f.sessions.filter((s) => new Date(s.starts_at).getTime() + s.duration_min * 60e3 <= now).reverse();
  return (
    <>
      <PTop eyebrow={f.student?.full_name} title="My classes" />
      <StudentSwitch />
      {f.enrolled.length === 0 ? <NotEnrolled /> : (
        <div className="p-card p-wrap">
          <h2>Upcoming</h2>
          {upcoming.length === 0 ? <p className="p-muted">The timetable will appear here once the academy adds it.</p> : (
            <table className="p-table">
              <thead><tr><th>When</th><th>Class</th><th>Subject</th><th></th></tr></thead>
              <tbody>{upcoming.map((s) => (
                <tr key={s.id}><td>{dateTime(s.starts_at)}</td><td>{s.title ?? '—'}</td><td>{s.subject}</td>
                  <td style={{ textAlign: 'right' }}>{s.join_url ? <a className="p-btn sm" href={s.join_url} target="_blank" rel="noreferrer">Join</a> : <span className="p-muted" style={{ fontSize: 12 }}>Link soon</span>}</td></tr>
              ))}</tbody>
            </table>
          )}
          {past.length > 0 && <>
            <h2 style={{ marginTop: 28 }}>Last 30 days</h2>
            <table className="p-table"><tbody>{past.map((s) => <tr key={s.id}><td>{dateTime(s.starts_at)}</td><td>{s.title ?? '—'}</td><td>{s.subject}</td></tr>)}</tbody></table>
          </>}
        </div>
      )}
    </>
  );
}

export function Progress() {
  const f = useSelected();
  const mine = f.reports.filter((r) => r.student_id === f.sel);
  return (
    <>
      <PTop eyebrow={f.student?.full_name} title="Progress" />
      <StudentSwitch />
      {mine.length === 0 ? <div className="p-empty">Monthly test scores and teacher feedback will appear here after the first assessment.</div> : (
        <div className="p-card p-wrap">
          <table className="p-table">
            <thead><tr><th>Month</th><th>Subject</th><th>Score</th><th>Feedback</th></tr></thead>
            <tbody>{mine.map((r) => <tr key={r.id}><td>Month {r.month}</td><td>{r.subject}</td><td><strong>{r.score != null ? `${r.score}%` : '—'}</strong></td><td style={{ maxWidth: 420 }}>{r.feedback ?? '—'}</td></tr>)}</tbody>
          </table>
        </div>
      )}
    </>
  );
}

export function Materials() {
  const f = useSelected();
  const mine = f.materials.filter((m) => !m.batch_id || f.batchIds.has(m.batch_id));
  return (
    <>
      <PTop eyebrow={f.student?.full_name} title="Materials" />
      <StudentSwitch />
      {mine.length === 0 ? <div className="p-empty">Notes, worksheets and practice material will appear here.</div> : (
        <div className="p-grid">
          {mine.map((m) => (
            <a key={m.id} className="p-card lift" href={m.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
              <span className="tag">{m.batch_id ? f.batches.find((b) => b.id === m.batch_id)?.name ?? 'Batch' : 'All students'}</span>
              <h2 style={{ margin: '12px 0 4px' }}>{m.title}</h2>
              {m.note && <p className="p-muted" style={{ fontSize: 13 }}>{m.note}</p>}
              <p style={{ margin: '12px 0 0', fontSize: 13, fontWeight: 500 }}>Open →</p>
            </a>
          ))}
        </div>
      )}
    </>
  );
}

export function Payments() {
  const f = useFam();
  const rows = f.payments.filter((p) => p.status !== 'created');
  return (
    <>
      <PTop title="Payments & receipts" right={<Link className="p-btn light" to="/programs">Enrol in another program</Link>} />
      {rows.length === 0 ? <div className="p-empty">Your payments and receipts will appear here.</div> : (
        <div className="p-card p-wrap">
          <table className="p-table">
            <thead><tr><th>Date</th><th>Item</th><th>Student</th><th>Amount</th><th>Status</th><th></th></tr></thead>
            <tbody>{rows.map((p) => {
              const e = f.enrolments.find((x) => x.id === p.enrolment_id);
              const b = f.batches.find((x) => x.id === e?.batch_id);
              const s = f.students.find((x) => x.id === e?.student_id);
              return (
                <tr key={p.id}><td>{day(p.paid_at ?? p.created_at)}</td><td>{b?.name ?? '—'}</td><td>{s?.full_name ?? '—'}</td><td><strong>{inr(p.amount_inr)}</strong></td><td><StatusTag s={p.status} /></td>
                  <td style={{ textAlign: 'right' }}>{p.status === 'paid' && <Link to={`/payment/success?id=${p.id}`} style={{ fontSize: 13, fontWeight: 500 }}>Receipt ↓</Link>}</td></tr>
              );
            })}</tbody>
          </table>
        </div>
      )}
    </>
  );
}

export function Messages() {
  const { session } = useAuth();
  const [threads, setThreads] = useState<Enquiry[]>([]);
  const [msgs, setMsgs] = useState<EnquiryMessage[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [composing, setComposing] = useState(false);
  const [err, setErr] = useState('');

  async function load() {
    const [t, m] = await Promise.all([
      supabase.from('enquiries').select('*').eq('user_id', session!.user.id).order('created_at', { ascending: false }),
      supabase.from('enquiry_messages').select('*').order('created_at'),
    ]);
    setThreads((t.data as Enquiry[]) ?? []);
    setMsgs((m.data as EnquiryMessage[]) ?? []);
  }
  useEffect(() => {
    void load();
    localStorage.setItem('sb_msgs_seen', new Date().toISOString());
    const ch = supabase.channel('my-messages').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'enquiry_messages' }, () => void load()).subscribe();
    return () => { void supabase.removeChannel(ch); };
  }, []);

  async function start(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const { error } = await supabase.from('enquiries').insert({
      kind: 'message', user_id: session!.user.id, name: String(fd.get('name')), email: session!.user.email,
      program: String(fd.get('topic')) || null, message: String(fd.get('message')),
    });
    if (error) return setErr('Message could not be sent.');
    setComposing(false);
    void load();
  }

  async function reply(e: FormEvent<HTMLFormElement>, id: string) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = String(new FormData(form).get('body') ?? '').trim();
    if (!body) return;
    const { error } = await supabase.from('enquiry_messages').insert({ enquiry_id: id, sender: 'parent', body });
    if (error) return setErr('Reply could not be sent.');
    form.reset();
    void load();
  }

  return (
    <>
      <PTop title="Messages" right={<button className="p-btn" onClick={() => setComposing(!composing)}>{composing ? 'Cancel' : 'New message'}</button>} />
      {err && <p className="notice-err">{err}</p>}
      {composing && <NewMessage onSubmit={start} />}
      {threads.length === 0 && !composing ? <div className="p-empty">Questions about classes, fees or progress? Send Maria a message; replies appear here and by email.</div> : (
        <div style={{ display: 'grid', gap: 10 }}>
          {threads.map((t) => {
            const thread = msgs.filter((m) => m.enquiry_id === t.id);
            const last = thread.at(-1);
            return (
              <div key={t.id} className="p-card" style={{ padding: 0 }}>
                <button type="button" onClick={() => setOpen(open === t.id ? null : t.id)} aria-expanded={open === t.id} style={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', width: '100%', padding: '18px 22px', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                  <strong style={{ fontWeight: 600 }}>{t.program ?? 'Message'}</strong>
                  <span className="p-muted" style={{ flex: 1, minWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 13 }}>{last?.body ?? t.message}</span>
                  {last?.sender === 'admin' && <span className="tag new">Reply from academy</span>}
                  <span className="p-muted" style={{ fontSize: 12 }}>{day(last?.created_at ?? t.created_at)}</span>
                </button>
                {open === t.id && (
                  <div style={{ padding: '0 22px 22px' }}>
                    <div className="p-thread">
                      <div className="p-bubble me">{t.message}<small>{dateTime(t.created_at)}</small></div>
                      {thread.map((m) => <div key={m.id} className={`p-bubble ${m.sender === 'parent' ? 'me' : 'them'}`}>{m.body}<small>{m.sender === 'admin' ? 'STEMbridge · ' : ''}{dateTime(m.created_at)}</small></div>)}
                    </div>
                    {t.status !== 'closed' ? (
                      <form onSubmit={(e) => void reply(e, t.id)} style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                        <label className="p-field" style={{ flex: 1 }}><span className="sr-only" style={{ position: 'absolute', left: -9999 }}>Reply</span><textarea name="body" placeholder="Write a reply…" required maxLength={4000} style={{ minHeight: 48 }} /></label>
                        <button className="p-btn" style={{ alignSelf: 'flex-end' }}>Send</button>
                      </form>
                    ) : <p className="p-muted" style={{ marginTop: 12, fontSize: 13 }}>This conversation is closed. Start a new message if you need anything else.</p>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

function NewMessage({ onSubmit }: { onSubmit: (e: FormEvent<HTMLFormElement>) => void }) {
  const { profile } = useAuth();
  return (
    <form className="p-card p-form" style={{ marginBottom: 16 }} onSubmit={onSubmit}>
      <input type="hidden" name="name" value={profile?.full_name ?? ''} />
      <label className="p-field">Topic
        <select name="topic" defaultValue="Classes and timings">
          {['Classes and timings', 'Fees and payments', 'Progress', 'Materials', 'Something else'].map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label className="p-field full">Message<textarea name="message" required maxLength={4000} /></label>
      <div><button className="p-btn">Send message</button></div>
    </form>
  );
}

export function Profile() {
  const { profile, refreshProfile } = useAuth();
  const f = useFam();
  const [msg, setMsg] = useState('');
  const [editing, setEditing] = useState<Student | 'new' | null>(null);

  async function saveProfile(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const { error } = await supabase.from('profiles').update({
      full_name: String(fd.get('full_name')).trim(), phone: String(fd.get('phone')).trim() || null, location: String(fd.get('location')).trim() || null,
    }).eq('id', profile!.id);
    setMsg(error ? 'Could not save. Check the phone number format (e.g. +91 98765 43210).' : 'Saved.');
    if (!error) await refreshProfile();
  }
  async function saveStudent(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const row = { full_name: String(fd.get('full_name')).trim(), grade: String(fd.get('grade')).trim(), school_board: String(fd.get('school_board')).trim() || null };
    const res = editing === 'new'
      ? await supabase.from('students').insert({ ...row, parent_id: profile!.id })
      : await supabase.from('students').update(row).eq('id', (editing as Student).id);
    if (res.error) return setMsg('Could not save the student.');
    setEditing(null);
    await f.reload();
  }

  return (
    <>
      <PTop title="Profile" />
      <div style={{ display: 'grid', gap: 16 }}>
        <form className="p-card p-form" onSubmit={saveProfile} key={profile?.id}>
          <h2 className="full" style={{ margin: 0 }}>Account details</h2>
          <label className="p-field">Full name<input name="full_name" required maxLength={120} defaultValue={profile?.full_name} /></label>
          <label className="p-field">Email<input value={profile?.email ?? ''} disabled /></label>
          <label className="p-field">Phone<input name="phone" type="tel" defaultValue={profile?.phone ?? ''} /></label>
          <label className="p-field">City and country<input name="location" maxLength={120} defaultValue={profile?.location ?? ''} /></label>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><button className="p-btn">Save</button>{msg && <span className="p-muted">{msg}</span>}</div>
        </form>

        <div className="p-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0 }}>Students</h2>
            <button className="p-btn light sm" onClick={() => setEditing('new')}>+ Add student</button>
          </div>
          <div style={{ display: 'grid', gap: 8, marginTop: 14 }}>
            {f.students.map((s, i) => (
              <div key={s.id} style={{ display: 'flex', gap: 12, alignItems: 'center', background: '#F7F8F6', borderRadius: 16, padding: 12 }}>
                <span className={TONES[i % 4]} style={{ width: 34, height: 34 }} aria-hidden="true" />
                <span style={{ flex: 1 }}><strong style={{ fontWeight: 500 }}>{s.full_name}</strong><span className="p-muted" style={{ fontSize: 13 }}> · {s.grade}{s.school_board ? ` · ${s.school_board}` : ''}</span></span>
                <button className="p-btn light sm" onClick={() => setEditing(s)}>Edit</button>
              </div>
            ))}
            {f.students.length === 0 && <p className="p-muted">No students yet.</p>}
          </div>
          {editing && (
            <form className="p-form" style={{ marginTop: 16 }} onSubmit={saveStudent} key={editing === 'new' ? 'new' : editing.id}>
              <label className="p-field">Student's full name<input name="full_name" required maxLength={120} defaultValue={editing === 'new' ? '' : editing.full_name} /></label>
              <label className="p-field">Grade or standard<input name="grade" required maxLength={40} defaultValue={editing === 'new' ? '' : editing.grade} /></label>
              <label className="p-field">School board<input name="school_board" maxLength={80} defaultValue={editing === 'new' ? '' : editing.school_board ?? ''} /></label>
              <div style={{ display: 'flex', gap: 8 }}><button className="p-btn">Save</button><button type="button" className="p-btn light" onClick={() => setEditing(null)}>Cancel</button></div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

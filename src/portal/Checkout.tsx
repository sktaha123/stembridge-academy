import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { PROGRAM_NAMES, day, money, type Student } from '../lib/db';
import { useRegion } from '../lib/region';
import { noteFor, offeredIn, per, priceFor, unitFor } from '../lib/pricing';
import { RegionNote } from '../site/Pricing';
import { useAuth } from '../auth/AuthProvider';
import { useFamily } from './useFamily';
import { Crumb } from '../site/ui';
import './portal.css';

type RazorpayResponse = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => { open: () => void; on: (e: string, cb: (r: unknown) => void) => void };
  }
}

function loadRazorpay(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export default function Checkout() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { profile, session } = useAuth();
  const { students, batches, enrolments, loading, reload } = useFamily();
  const program = params.get('program');
  const [batchId, setBatchId] = useState(params.get('batch') ?? '');
  const [studentId, setStudentId] = useState('');
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  // Region (India → ₹, elsewhere → $) comes from IP detection, and the visitor can correct it.
  const { cur: regionCur } = useRegion();
  const cur = regionCur ?? 'USD';
  const [subjects, setSubjects] = useState<string[]>([]);

  const options = useMemo(
    () => batches.filter((b) => b.registration_open && !b.enquiry_only && (!program || b.program_slug === program)),
    [batches, program],
  );
  useEffect(() => {
    if (!batchId && options.length === 1) setBatchId(options[0].id);
  }, [options, batchId]);
  useEffect(() => {
    if (!studentId && students.length === 1) setStudentId(students[0].id);
    if (!loading && students.length === 0) setAdding(true);
  }, [students, studentId, loading]);

  const batch = batches.find((b) => b.id === batchId);
  useEffect(() => { setSubjects(batch && batch.subjects.length === 1 ? [...batch.subjects] : []); }, [batchId]); // eslint-disable-line react-hooks/exhaustive-deps
  const needsSubjects = !!batch && batch.max_subjects > 0 && batch.subjects.length > 0;
  const available = !!batch && offeredIn(batch, cur);
  const amount = batch && available && (!needsSubjects || subjects.length > 0) ? priceFor(batch, cur, subjects.length) : null;
  const unit = batch ? per(unitFor(batch, cur)) : '';
  function toggleSubject(sub: string) {
    if (!batch) return;
    setSubjects((cur0) => cur0.includes(sub) ? cur0.filter((x) => x !== sub) : cur0.length >= batch.max_subjects ? [...cur0.slice(1), sub] : [...cur0, sub]);
  }
  const student = students.find((s) => s.id === studentId);
  const alreadyIn = !!enrolments.find((e) => e.batch_id === batchId && e.student_id === studentId && e.status === 'paid');
  const bankHref = `/contact?program=${batch?.program_slug ?? program ?? ''}`;
  const programName = program ? PROGRAM_NAMES[program] : batch ? PROGRAM_NAMES[batch.program_slug] : 'a program';

  async function addStudent(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const row = { full_name: String(fd.get('full_name')).trim(), grade: String(fd.get('grade')).trim(), school_board: String(fd.get('school_board') ?? '').trim() || null, parent_id: session!.user.id };
    const { data, error: err } = await supabase.from('students').insert(row).select('*').single();
    if (err) return setError(err.code === '23505' ? 'This account already has a student. Refresh the page.' : `Could not save the student: ${err.message}`);
    await reload();
    setStudentId((data as Student).id);
    setAdding(false);
  }

  async function pay() {
    if (!batch || !student || amount == null) return;
    setBusy(true);
    setError('');
    const { data, error: err } = await supabase.functions.invoke('razorpay-order', { body: { batch_id: batch.id, student_id: student.id, currency: cur, subjects } });
    if (err || !data?.order_id) {
      let msg = 'Could not start the payment. Please try again.';
      try { const j = await (err as { context?: Response })?.context?.json(); if (j?.error) msg = j.error; } catch { /* keep default */ }
      setBusy(false);
      return setError(msg);
    }
    if (!(await loadRazorpay()) || !window.Razorpay) {
      setBusy(false);
      return setError('The payment window could not load. Check your connection and try again.');
    }
    const rzp = new window.Razorpay({
      key: data.key_id,
      order_id: data.order_id,
      amount: data.amount,
      currency: data.currency,
      name: 'STEMbridge Academy',
      description: `${data.batch_name} · ${data.student_name}`,
      prefill: data.prefill,
      theme: { color: '#0E1B2E' },
      handler: async (r: RazorpayResponse) => {
        const v = await supabase.functions.invoke('razorpay-verify', { body: r });
        navigate(v.error ? `/payment/pending?id=${data.payment_id}` : `/payment/success?id=${data.payment_id}`, { replace: true });
      },
      modal: { ondismiss: () => setBusy(false) },
    });
    rzp.on('payment.failed', () => navigate(`/payment/failed?batch=${batch.id}`, { replace: true }));
    rzp.open();
  }

  if (loading) return <section className="wrap" style={{ padding: '80px 40px' }}><p className="body">Loading…</p></section>;

  return (
    <section className="wrap nb-co" style={{ paddingBottom: 80 }}>
      <Crumb items={[['Home', '/'], ['Programs', '/programs'], ...(program ? [[programName, `/programs/${program}`] as [string, string]] : []), ['Register']]} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, paddingTop: 32, alignItems: 'flex-start' }}>
        <div style={{ flex: '1.4 1 460px', display: 'grid', gap: 16 }}>
          <div>
            <p className="eyebrow">Register in 3 easy steps</p>
            <h1 className="h2">Register for {programName}</h1>
          </div>

          <div className="p-card">
            <h2>1. Choose a batch</h2>
            <RegionNote style={{ margin: '0 0 12px' }} />
            {options.length === 0 ? (
              <div className="p-empty">Registration for this program isn't open right now. <Link to={`/contact${program ? `?program=${program}` : ''}`}>Send us an enquiry</Link> and we'll let you know when it opens.</div>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {options.map((b) => (
                  <label key={b.id} className="p-chip" style={{ borderRadius: 18, padding: 16, alignItems: 'flex-start', background: b.id === batchId ? '#FFF6CC' : '#fff', borderColor: '#101828', boxShadow: b.id === batchId ? '3px 3px 0 #101828' : 'none' }}>
                    <input type="radio" name="batch" checked={b.id === batchId} onChange={() => setBatchId(b.id)} style={{ marginTop: 4, accentColor: '#101828' }} />
                    <span style={{ flex: 1 }}>
                      <strong style={{ display: 'block', fontWeight: 600 }}>{b.name}</strong>
                      <span className="p-muted" style={{ fontSize: 13 }}>{[b.audience, b.schedule, b.start_date ? `Starts ${day(b.start_date)}` : null, noteFor(b, cur) !== b.schedule ? noteFor(b, cur) : null].filter(Boolean).join(' · ')}</span>
                    </span>
                    <strong style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{!offeredIn(b, cur) ? (b.india_only ? 'India only' : 'Fee coming soon') : `From ${money(priceFor(b, cur, 1), cur)}${per(unitFor(b, cur))}`}</strong>
                  </label>
                ))}
              </div>
            )}
          </div>

          {batch && needsSubjects && available && (
            <div className="p-card">
              <h2>Choose subjects</h2>
              <p className="p-muted" style={{ fontSize: 13, margin: '0 0 12px' }}>{batch.max_subjects > 1 ? `Pick up to ${batch.max_subjects} subjects.` : 'Pick one subject.'} {batch.subjects.length === 2 && batch.max_subjects === 2 && priceFor(batch, cur, 2) != null ? `Both together: ${money(priceFor(batch, cur, 2), cur)}${unit}.` : ''}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {batch.subjects.map((sub) => (
                  <label key={sub} className={`p-chip${subjects.includes(sub) ? ' on' : ''}`} style={{ padding: '10px 16px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={subjects.includes(sub)} onChange={() => toggleSubject(sub)} style={{ accentColor: '#101828' }} />{sub}
                  </label>
                ))}
              </div>
            </div>
          )}
          {batch && !available && (
            <div className="p-card"><div className="p-empty">{batch.india_only ? 'This batch is currently available only to students in India.' : 'The fee for your region has not been announced yet.'} <Link to={bankHref}>Send us an enquiry</Link> for updates.</div></div>
          )}

          <div className="p-card">
            <h2>2. Student</h2>
            {student && (
              <p style={{ margin: 0, fontSize: 15 }}><strong style={{ fontWeight: 600 }}>{student.full_name}</strong><span className="p-muted"> · {student.grade}</span></p>
            )}
            {adding && (
              <form className="p-form" onSubmit={addStudent}>
                <label className="p-field">Student's full name<input name="full_name" required maxLength={120} /></label>
                <label className="p-field">Grade or standard<input name="grade" required maxLength={40} placeholder="e.g. Grade 6, Std 9" /></label>
                <label className="p-field">School board (optional)<input name="school_board" maxLength={80} placeholder="e.g. CBSE, ICSE, IB" /></label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="p-btn">Save student</button>
                </div>
              </form>
            )}
          </div>
          {error && <p className="notice-err" role="alert">{error}</p>}
        </div>

        <aside className="p-card co-receipt" style={{ flex: '1 1 320px', position: 'sticky', top: 20 }}>
          <span className="co-tape" aria-hidden />
          <h2>3. Review and pay</h2>
          <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '10px 16px', margin: '18px 0', fontSize: 14 }}>
            <dt className="p-muted">Batch</dt><dd style={{ margin: 0, textAlign: 'right' }}>{batch?.name ?? '—'}</dd>
            {needsSubjects && <><dt className="p-muted">Subjects</dt><dd style={{ margin: 0, textAlign: 'right' }}>{subjects.length ? subjects.join(' + ') : '—'}</dd></>}
            {needsSubjects && subjects.length > 0 && batch && <><dt className="p-muted">Fee</dt><dd style={{ margin: 0, textAlign: 'right' }}>{subjects.length > 1 ? 'Combo price' : 'Single subject'}</dd></>}
            <dt className="p-muted">Student</dt><dd style={{ margin: 0, textAlign: 'right' }}>{student ? `${student.full_name} · ${student.grade}` : '—'}</dd>
            <dt className="p-muted">Parent</dt><dd style={{ margin: 0, textAlign: 'right' }}>{profile?.full_name ?? (session?.user.user_metadata?.full_name as string | undefined) ?? session?.user.email}</dd>
          </dl>
          <div style={{ borderTop: '2px dashed #101828', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontWeight: 500 }}>Total</span>
            <span style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em' }}>{amount != null ? money(amount, cur) : '—'}{amount != null && <small style={{ fontSize: 14, fontWeight: 500 }}>{unit}</small>}</span>
          </div>
          {batch && !available ? (
            <p className="p-muted" style={{ marginTop: 18 }}>{batch.india_only ? 'Available only to students in India.' : 'Fee not announced for your region yet.'}</p>
          ) : (
            <>
              {alreadyIn && <p className="notice-ok" style={{ marginTop: 18 }}>{student?.full_name} is already enrolled in this batch. Paying again adds another month. <Link to="/dashboard">Go to dashboard</Link></p>}
              <button type="button" className="p-btn" style={{ width: '100%', marginTop: 18 }} disabled={!batch || !student || busy || amount == null || !regionCur} onClick={() => void pay()}>
                {busy ? 'Opening secure payment…' : amount == null ? (needsSubjects ? 'Choose subjects to continue' : 'Pay') : `Pay ${money(amount, cur)}${unitFor(batch!, cur) === 'month' ? ' for this month' : ''}`}
              </button>
              <p className="p-muted" style={{ fontSize: 13, marginTop: 10, textAlign: 'center' }}>Prefer a bank transfer? <Link to={bankHref}>Ask us for the details</Link></p>
            </>
          )}
          <p className="p-muted" style={{ fontSize: 12, marginTop: 14 }}>🔒 Secure payment by Razorpay. {cur === 'INR' ? 'UPI, cards, netbanking and wallets in rupees.' : 'International cards in US dollars.'} See our <Link to="/policies#enrollment-payment">enrollment &amp; payment policy</Link>.</p>
        </aside>
      </div>
    </section>
  );
}

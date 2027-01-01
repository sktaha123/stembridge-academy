import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { PROGRAM_NAMES, day, money, type Student } from '../lib/db';
import { useRegion } from '../lib/region';
import { classPlan, comboSaving, hasPathway, isPathwayPick, monthsLabel, perClass, noteFor, offeredIn, per, priceFor, unitFor } from '../lib/pricing';
import { ClassPlanView, RegionNote, SlotBadge, slotsLeft, useTaken } from '../site/Pricing';
import { useAuth } from '../auth/AuthProvider';
import { useFamily } from './useFamily';
import { Crumb } from '../site/ui';
import './portal.css';
import './nb-portal.css';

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
  const [phase1, setPhase1] = useState<string[]>([]);
  const [months, setMonths] = useState(1);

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
  useEffect(() => {
    setSubjects(batch && batch.subjects.length === 1 ? [...batch.subjects] : []);
    setPhase1([]);
    setMonths(batch?.durations?.[0] ?? 1);
  }, [batchId]); // eslint-disable-line react-hooks/exhaustive-deps
  const needsSubjects = !!batch && batch.max_subjects > 0 && batch.subjects.length > 0;
  const available = !!batch && offeredIn(batch, cur);
  const canPathway = !!batch && hasPathway(batch);
  const isPathway = !!batch && isPathwayPick(batch, subjects.length);
  const phase2 = isPathway ? subjects.filter((x) => !phase1.includes(x)) : [];
  const taken = useTaken();
  // Slots: program-wide and per subject (capacity minus confirmed enrolments).
  const batchLeft = slotsLeft(batch, taken);
  const fullSubjects = batch ? subjects.filter((x) => slotsLeft(batch, taken, x) === 0) : [];
  const isFull = batchLeft === 0 || fullSubjects.length > 0;
  // Valid picks: 1..max_subjects, or every subject (pathway) with Phase 1 chosen.
  const validPick = !needsSubjects || (subjects.length > 0 && (subjects.length <= batch!.max_subjects || (isPathway && phase1.length === batch!.max_subjects)));
  const priceCount = isPathway ? batch!.max_subjects : subjects.length;
  const monthly = batch && available && validPick && !isFull ? priceFor(batch, cur, priceCount) : null;
  const phase2Monthly = isPathway && batch ? priceFor(batch, cur, subjects.length - batch.max_subjects) : null;
  const durations = batch?.durations?.length ? batch.durations : [1];
  const amount = monthly != null ? monthly * months : null;
  const unit = batch ? per(unitFor(batch, cur)) : '';
  const monthlyUnit = !!batch && unitFor(batch, cur) === 'month';
  const programMonths = isPathway ? batch!.pathway_months : batch?.program_months ?? null;
  // Two-subject saving and per-class cost, all from the same price arrays used for payment.
  const saving = comboSaving(batch, cur);
  const comboApplies = !!saving && priceCount === 2 && monthly != null;
  const plan = batch && validPick && subjects.length ? classPlan(batch, subjects.length) : null;
  const classesPerMonth = plan ? plan.phases[0].perMonth : null;
  const lecture = monthly != null && monthlyUnit && classesPerMonth ? perClass(monthly, classesPerMonth) : null;
  // Savings shown in the promo panel: the chosen batch, else one per program on this page.
  const promo = (batch ? [batch] : options).reduce<{ name: string; save: number }[]>((acc, b) => {
    const sv = offeredIn(b, cur) ? comboSaving(b, cur) : null;
    const name = PROGRAM_NAMES[b.program_slug] ?? b.name;
    if (sv && !acc.some((x) => x.name === name)) acc.push({ name, save: sv.save });
    return acc;
  }, []);
  function toggleSubject(sub: string) {
    if (!batch) return;
    setPhase1([]);
    const limit = canPathway ? Math.min(batch.subjects.length, batch.max_subjects * 2) : batch.max_subjects;
    setSubjects((cur0) => (cur0.includes(sub) ? cur0.filter((x) => x !== sub) : cur0.length >= limit ? [...cur0.slice(1), sub] : [...cur0, sub]));
  }
  function togglePhase1(sub: string) {
    if (!batch) return;
    setPhase1((p) => (p.includes(sub) ? p.filter((x) => x !== sub) : p.length >= batch.max_subjects ? [...p.slice(1), sub] : [...p, sub]));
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
    const { data, error: err } = await supabase.functions.invoke('razorpay-order', { body: { batch_id: batch.id, student_id: student.id, currency: cur, subjects, months, phase1: isPathway ? phase1 : [] } });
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
            <p className="eyebrow">Choose, review and pay</p>
            <h1 className="h2">Register for {programName}</h1>
          </div>

          {promo.length > 0 && regionCur && (
            <div className="co-promo">
              <span className="co-promo-tag">Two-subject offer</span>
              <h2>Choose Two Subjects &amp; Get a Special Discount!</h2>
              <p>Learn more, achieve more and save more! Choose any two eligible subjects and enjoy a discounted combination price.</p>
              <div className="co-promo-saves">
                {promo.map((x) => (
                  <div key={x.name}><span>{x.name}</span><strong>Save {money(x.save, cur)} per month</strong></div>
                ))}
              </div>
              <div className="co-promo-actions">
              <button type="button" className="p-btn" onClick={() => document.getElementById('co-choose')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>Explore Programs &amp; Save</button>
              <Link className="co-demo-link" to={`/free-demo${program ? `?program=${program}` : ''}`}>Not sure yet? Book a free demo class</Link>
              </div>
            </div>
          )}

          <div className="p-card" id="co-choose" style={{ scrollMarginTop: 100 }}>
            <h2>Choose a batch</h2>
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
                      <span className="p-muted" style={{ fontSize: 13 }}>{[b.audience, b.schedule, b.start_date ? `Starts ${day(b.start_date)}` : null, !b.schedule ? noteFor(b, cur) : null].filter(Boolean).join(' · ')}</span>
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
              <p className="p-muted" style={{ fontSize: 13, margin: '0 0 12px' }}>
                {canPathway ? `Pick 1 or 2 subjects for 5 months, or 3 or 4 for a ${batch.pathway_months}-month pathway in two phases.` : batch.max_subjects > 1 ? `Pick up to ${batch.max_subjects} subjects.` : 'Pick one subject.'}

              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {batch.subjects.map((sub) => (
                  <label key={sub} className={`p-chip co-pick${subjects.includes(sub) ? ' on' : ''}`} style={{ padding: '10px 16px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={subjects.includes(sub)} onChange={() => toggleSubject(sub)} style={{ accentColor: '#101828' }} />{sub}
                  </label>
                ))}
              </div>
              {saving && subjects.length === 2 && (
                <div className="co-save" role="status">
                  <div className="co-save-tag"><small>You save</small><b>{money(saving.save, cur)}</b><small>every month</small></div>
                  <div className="co-save-body"><strong><s>{money(saving.separate, cur)}</s>{money(saving.combo, cur)}/month</strong><span>{money(saving.single, cur)} × 2 separately, or {money(saving.combo, cur)} together</span></div>
                </div>
              )}
              {canPathway && !isPathway && (
                <button type="button" className="p-btn light sm" style={{ marginTop: 12 }} onClick={() => { setSubjects([...batch.subjects]); setPhase1([]); }}>
                  Select all {batch.subjects.length} ({batch.pathway_months}-month pathway)
                </button>
              )}
              {needsSubjects && subjects.length > batch.max_subjects && !isPathway && (
                <p className="notice-err" style={{ marginTop: 12 }}>Choose up to {batch.max_subjects} subjects.</p>
              )}
              {Object.keys(batch.subject_seats ?? {}).length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                  {batch.subjects.filter((x) => batch.subject_seats[x] != null).map((x) => <SlotBadge key={x} left={slotsLeft(batch, taken, x)} total={batch.subject_seats[x]} label={x} />)}
                </div>
              )}
              {batchLeft != null && <div style={{ marginTop: 12 }}><SlotBadge left={batchLeft} total={batch.seats} label={batch.subjects.length > 1 ? `${batch.name} · all ${batch.subjects.length} subjects` : undefined} /></div>}
              {isFull && <p className="notice-err" style={{ marginTop: 12 }}>{fullSubjects.length ? `${fullSubjects.join(' and ')} ${fullSubjects.length > 1 ? 'are' : 'is'} full.` : 'This batch is full.'} <Link to={bankHref}>Ask us</Link> about the next opening.</p>}
            </div>
          )}

          {batch && isPathway && available && (
            <div className="p-card">
              <h2>Plan your two phases</h2>
              <p className="p-muted" style={{ fontSize: 13, margin: '0 0 12px' }}>Your {subjects.length} subjects run over {batch.pathway_months} months. Choose {batch.max_subjects} for Phase 1; the other {subjects.length - batch.max_subjects} follow{subjects.length - batch.max_subjects === 1 ? 's' : ''} in Phase 2. Each subject appears once.</p>
              <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px,100%),1fr))' }}>
                <div style={{ border: '2px solid #101828', borderRadius: 14, padding: 14, background: '#FFF6CC' }}>
                  <strong style={{ display: 'block', marginBottom: 8 }}>Phase 1 · first {(batch.pathway_months ?? 10) / 2} months</strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {subjects.map((sub) => (
                      <label key={sub} className={`p-chip co-pick${phase1.includes(sub) ? ' on' : ''}`} style={{ padding: '8px 14px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={phase1.includes(sub)} onChange={() => togglePhase1(sub)} style={{ accentColor: '#101828' }} />{sub}
                      </label>
                    ))}
                  </div>
                </div>
                <div style={{ border: '2px dashed #101828', borderRadius: 14, padding: 14 }}>
                  <strong style={{ display: 'block', marginBottom: 8 }}>Phase 2 · next {(batch.pathway_months ?? 10) / 2} months</strong>
                  <p style={{ margin: 0, fontWeight: 600 }}>{phase1.length === batch.max_subjects ? phase2.join(' + ') : <span className="p-muted" style={{ fontWeight: 400 }}>Filled in once you pick Phase 1</span>}</p>
                </div>
              </div>
              <p className="p-muted" style={{ fontSize: 13, margin: '10px 0 0' }}>{(() => {
                const half = Math.round((batch.pathway_months ?? 10) / 2);
                const p1 = priceFor(batch, cur, batch.max_subjects) ?? 0;
                const p2 = priceFor(batch, cur, subjects.length - batch.max_subjects) ?? 0;
                return p1 === p2
                  ? `The ${money(p1, cur)}/month fee applies in both phases, ${money(p1 * half * 2, cur)} for the complete program.`
                  : `Phase 1 is ${money(p1, cur)}/month and Phase 2 is ${money(p2, cur)}/month, ${money(p1 * half + p2 * half, cur)} for the complete program. You pay for Phase 1 now.`;
              })()}</p>
            </div>
          )}

          {batch && available && batch.classes_per_subject != null && subjects.length > 0 && validPick && (
            <div className="p-card">
              <ClassPlanView b={batch} subjects={subjects} phase1={isPathway && phase1.length === batch.max_subjects ? phase1 : undefined} title={`Your ${programName.replace(/ Program$/, '')} Program`} />
            </div>
          )}

          {batch && available && durations.length > 1 && (
            <div className="p-card">
              <h2>Payment duration</h2>
              <p className="p-muted" style={{ fontSize: 13, margin: '0 0 12px' }}>Pay for 1, 3 or 5 months now. The monthly fee stays the same; you can renew when the period ends.</p>
              <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fit, minmax(min(140px,100%),1fr))' }}>
                {durations.map((d) => (
                  <label key={d} className={`p-chip${months === d ? ' on' : ''}`} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2, padding: '12px 16px', borderRadius: 14, cursor: 'pointer' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><input type="radio" name="months" checked={months === d} onChange={() => setMonths(d)} style={{ accentColor: '#101828' }} />{monthsLabel(d)}</span>
                    <strong style={{ fontSize: 16 }}>{monthly != null ? money(monthly * d, cur) : '—'}</strong>
                  </label>
                ))}
              </div>
            </div>
          )}
          {batch && !available && (
            <div className="p-card"><div className="p-empty">{batch.india_only ? 'This batch is currently available only to students in India.' : 'The fee for your region has not been announced yet.'} <Link to={bankHref}>Send us an enquiry</Link> for updates.</div></div>
          )}

          <div className="p-card">
            <h2>Student details</h2>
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

        <aside className="p-card co-receipt" style={{ flex: '1 1 320px', position: 'sticky', top: 96 }}>
          <span className="co-tape" aria-hidden />
          <h2>Fee summary</h2>
          <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '10px 16px', margin: '18px 0', fontSize: 14 }}>
            <dt className="p-muted">Program</dt><dd style={{ margin: 0, textAlign: 'right' }}>{batch ? PROGRAM_NAMES[batch.program_slug] ?? programName : programName}</dd>
            <dt className="p-muted">Batch</dt><dd style={{ margin: 0, textAlign: 'right' }}>{batch?.name ?? '—'}</dd>
            {needsSubjects && <><dt className="p-muted">Subjects</dt><dd style={{ margin: 0, textAlign: 'right' }}>{subjects.length ? subjects.join(' + ') : '—'}</dd></>}
            {isPathway && <><dt className="p-muted">Phase 1</dt><dd style={{ margin: 0, textAlign: 'right' }}>{phase1.length === batch!.max_subjects ? phase1.join(' + ') : 'Choose subjects'}</dd>
              <dt className="p-muted">Phase 2</dt><dd style={{ margin: 0, textAlign: 'right' }}>{phase1.length === batch!.max_subjects ? phase2.join(' + ') : '—'}</dd></>}
            {plan && <>
              <dt className="p-muted">Classes per subject per month</dt><dd style={{ margin: 0, textAlign: 'right' }}>{plan.per}</dd>
              <dt className="p-muted">Total classes per month</dt><dd style={{ margin: 0, textAlign: 'right' }}>{isPathway ? plan.phases.map((ph) => ph.perMonth).join(' → ') : plan.phases[0].perMonth}</dd>
            </>}
            {programMonths != null && <><dt className="p-muted">Program duration</dt><dd style={{ margin: 0, textAlign: 'right' }}>{monthsLabel(programMonths)}{isPathway ? ' (2 phases)' : ''}</dd></>}
            {plan && <><dt className="p-muted">Total classes over {monthsLabel(plan.months)}</dt><dd style={{ margin: 0, textAlign: 'right' }}>{plan.total}</dd></>}
            {monthly != null && comboApplies && <>
              <dt className="p-muted">{isPathway ? 'Phase 1 fee, subjects separately' : 'Monthly fee, subjects separately'}</dt><dd style={{ margin: 0, textAlign: 'right' }}>{money(saving!.separate, cur)}{unit}</dd>
              <dt className="p-muted">Two-subject saving</dt><dd style={{ margin: 0, textAlign: 'right', color: '#0B8A5E' }}>− {money(saving!.save, cur)}{unit}</dd>
            </>}
            {monthly != null && <><dt className="p-muted">{comboApplies ? (isPathway ? 'Phase 1 monthly payable' : 'Final monthly payable') : isPathway ? 'Phase 1 monthly fee' : monthlyUnit ? 'Monthly program fee' : 'Fee'}</dt><dd style={{ margin: 0, textAlign: 'right' }}>{money(monthly, cur)}{unit}</dd></>}
            {isPathway && phase2Monthly != null && monthly != null && phase2Monthly !== monthly && <><dt className="p-muted">Phase 2 monthly fee</dt><dd style={{ margin: 0, textAlign: 'right' }}>{money(phase2Monthly, cur)}{unit}</dd></>}
            {lecture != null && <><dt className="p-muted">Cost per lecture</dt><dd style={{ margin: 0, textAlign: 'right' }}>{money(lecture, cur)}<span className="p-muted" style={{ display: 'block', fontSize: 11, fontWeight: 400 }}>{money(monthly, cur)} ÷ {classesPerMonth} classes</span></dd></>}
            {durations.length > 1 && <><dt className="p-muted">Paying for</dt><dd style={{ margin: 0, textAlign: 'right' }}>{monthsLabel(months)}</dd></>}
            <dt className="p-muted">Student</dt><dd style={{ margin: 0, textAlign: 'right' }}>{student ? `${student.full_name} · ${student.grade}` : '—'}</dd>
            <dt className="p-muted">Parent</dt><dd style={{ margin: 0, textAlign: 'right' }}>{profile?.full_name ?? (session?.user.user_metadata?.full_name as string | undefined) ?? session?.user.email}</dd>
          </dl>
          <div style={{ borderTop: '2px dashed #101828', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontWeight: 500 }}>{durations.length > 1 && amount != null ? `Total for ${monthsLabel(months)}` : 'Amount payable now'}</span>
            <span style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em' }}>{amount != null ? money(amount, cur) : '—'}</span>
          </div>
          {batch && !available ? (
            <p className="p-muted" style={{ marginTop: 18 }}>{batch.india_only ? 'Available only to students in India.' : 'Fee not announced for your region yet.'}</p>
          ) : (
            <>
              {alreadyIn && <p className="notice-ok" style={{ marginTop: 18 }}>{student?.full_name} is already enrolled in this batch. Paying again covers the next period. <Link to="/dashboard">Go to dashboard</Link></p>}
              <button type="button" className="p-btn" style={{ width: '100%', marginTop: 18 }} disabled={!batch || !student || busy || amount == null || !regionCur || isFull} onClick={() => void pay()}>
                {busy ? 'Opening secure payment…' : amount == null ? (needsSubjects ? (isPathway ? 'Choose Phase 1 subjects' : 'Choose subjects to continue') : 'Pay') : `Pay ${money(amount, cur)}${monthlyUnit ? ` for ${monthsLabel(months)}` : ''}`}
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

import { Fragment, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { day, money, type Batch, type Enrolment, type Payment, type Student } from '../lib/db';
import { useAuth } from '../auth/AuthProvider';
import { Obj } from '../site/ui';
import './portal.css';
import './nb-portal.css';

type Full = { pay: Payment; enrol: Enrolment; batch: Batch; student: Student };

async function loadPayment(id: string): Promise<Full | null> {
  const { data: pay } = await supabase.from('payments').select('*').eq('id', id).maybeSingle();
  if (!pay) return null;
  const { data: enrol } = await supabase.from('enrolments').select('*').eq('id', pay.enrolment_id).single();
  const [{ data: batch }, { data: student }] = await Promise.all([
    supabase.from('batches').select('*').eq('id', enrol!.batch_id).single(),
    supabase.from('students').select('*').eq('id', enrol!.student_id).single(),
  ]);
  return { pay, enrol, batch, student } as Full;
}

const NEXT = [
  ['pencil', 'Diagnostic test', 'A short test helps us understand where your child is starting from.'],
  ['globe', 'Batch and timings', "We'll share the class schedule and live class link by email."],
  ['bulb', 'First live class', 'Join from your dashboard. Notes and practice material appear there too.'],
  ['cap', 'Track progress', 'Weekly practice, monthly tests and parent reports, all in one place.'],
] as const;

export function PaymentSuccess() {
  const [params] = useSearchParams();
  const { profile } = useAuth();
  const id = params.get('id') ?? '';
  const [full, setFull] = useState<Full | null | undefined>(undefined);

  useEffect(() => {
    let n = 0;
    let stop = false;
    const tick = async () => {
      const f = await loadPayment(id);
      if (stop) return;
      setFull(f);
      // The webhook may land a moment after the redirect: check a few more times.
      if (f && f.pay.status !== 'paid' && n++ < 10) setTimeout(tick, 3000);
    };
    void tick();
    return () => { stop = true; };
  }, [id]);

  if (full === undefined) return <Wait text="Confirming your payment…" />;
  if (!full) return <Wait text="We couldn't find this payment." link />;
  const paid = full.pay.status === 'paid';

  return (
    <section className="wrap nb-co" style={{ paddingTop: 36, paddingBottom: 80 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        <div style={{ flex: '1.3 1 460px' }}>
          <div aria-hidden="true" style={{ position: 'relative', height: 220, borderRadius: 30, background: 'linear-gradient(140deg,#EEE9DF,#E6E1D7 45%,#DCE2EC)', overflow: 'hidden' }}>
            <Obj name="cap" style={{ left: '8%', top: 24, width: 100 }} r={-8} />
            <Obj name="atom" style={{ right: '10%', top: 18, width: 90 }} />
            <Obj name="books" style={{ right: '12%', bottom: 14, width: 100 }} />
            <Obj name="pencil" style={{ left: '16%', bottom: 16, width: 70 }} r={-20} />
            <span style={{ position: 'absolute', left: 'calc(50% - 44px)', top: 66, width: 88, height: 88, borderRadius: '50%', background: paid ? 'radial-gradient(circle at 32% 28%,#B9F5CF,#2EBE6B 55%,#137A3F)' : 'radial-gradient(circle at 32% 28%,#FFE1B8,#FF9A3D 55%,#C25A10)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px -14px rgba(0,0,0,.35)' }}>
              <svg width="40" height="40" viewBox="0 0 40 40"><path d={paid ? 'M10 21l7 7 14-15' : 'M20 11v11M20 28v1'} fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
          <p className="eyebrow" style={{ marginTop: 28, color: paid ? '#1F5F52' : '#5C4A1E' }}>{paid ? 'Payment successful' : 'Payment processing'}</p>
          <h1 className="h2" style={{ fontSize: 'clamp(34px,4.4vw,56px)' }}>{paid ? <>Welcome to STEMbridge, {full.student.full_name}!</> : 'Almost there…'}</h1>
          <p className="body" style={{ fontSize: 15, marginTop: 14, maxWidth: 520 }}>
            {paid
              ? <>Your seat in {full.batch.name} is confirmed. Your receipt is saved in your dashboard, and we'll be in touch at {profile?.email} with next steps.</>
              : <>Razorpay is still confirming this payment. This page updates by itself; you can also check your dashboard in a few minutes. You won't be charged twice.</>}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24 }}>
            <Link className="p-btn" to="/dashboard">Go to my dashboard</Link>
            {paid && <button type="button" className="p-btn light" onClick={() => window.print()}>Download receipt (PDF)</button>}
          </div>
        </div>
        <Receipt full={full} />
      </div>

      {paid && (
        <>
          <h2 className="h3" style={{ fontSize: 24, marginTop: 56, marginBottom: 18 }}>What happens next</h2>
          <div className="p-grid">
            {NEXT.map(([o, t, d], i) => (
              <div key={t} className={`p-card${i === 3 ? ' p-dark' : ''}`} style={{ position: 'relative' }}>
                <span style={{ position: 'relative', display: 'block', width: 40, height: 40 }}><Obj name={o} style={{ inset: 0, width: 40 }} float={false} /></span>
                <p style={{ margin: '14px 0 4px', fontSize: 12, opacity: 0.6 }}>Step {i + 1}</p>
                <h3 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 600 }}>{t}</h3>
                <p className="p-muted" style={{ color: i === 3 ? '#C7C8CC' : undefined, fontSize: 13 }}>{d}</p>
              </div>
            ))}
          </div>
          <p className="p-muted" style={{ marginTop: 20 }}>Questions? <Link to="/dashboard/messages">Message the academy</Link>.</p>
        </>
      )}
    </section>
  );
}

function Receipt({ full }: { full: Full }) {
  const { pay, batch, student, enrol } = full;
  const rows: [string, string][] = [
    ['Student', `${student.full_name} · ${student.grade}`],
    ...(enrol.subjects?.length ? [['Subjects', enrol.subjects.join(' + ')] as [string, string]] : []),
    ...(enrol.pathway ? [['Phase 1', enrol.phase1.join(' + ')] as [string, string], ['Phase 2', enrol.phase2.join(' + ')] as [string, string]] : []),
    ...(enrol.months > 1 ? [['Paid for', `${enrol.months} months`] as [string, string]] : []),
    ['Receipt no.', pay.receipt_no ?? 'Issued once confirmed'],
    ['Date', day(pay.paid_at ?? pay.created_at)],
    ['Payment method', pay.method ? pay.method.toUpperCase() : '—'],
    ['Razorpay ID', pay.razorpay_payment_id ?? '—'],
  ];
  return (
    <aside className="p-card receipt" style={{ flex: '1 1 340px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>Receipt</h2>
        <span className={`tag ${pay.status === 'paid' ? 'ok' : 'warn'}`}>{pay.status === 'paid' ? 'Paid' : 'Processing'}</span>
      </div>
      <div style={{ margin: '16px 0', background: '#FFF4E6', borderRadius: 16, padding: 14 }}>
        <strong style={{ display: 'block', fontSize: 14 }}>{batch.name}</strong>
        <span className="p-muted" style={{ fontSize: 12 }}>{batch.audience}</span>
      </div>
      <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '10px 16px', margin: 0, fontSize: 13 }}>
        {rows.map(([k, v]) => <Fragment key={k}><dt className="p-muted" style={{ fontSize: 13 }}>{k}</dt><dd style={{ margin: 0, textAlign: 'right', wordBreak: 'break-all' }}>{v}</dd></Fragment>)}
      </dl>
      <div style={{ borderTop: '1px solid #ecedea', marginTop: 14, paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <strong style={{ fontSize: 14 }}>Amount paid</strong>
        <strong style={{ fontSize: 22, letterSpacing: '-0.02em' }}>{money(pay.amount_inr, pay.currency)}</strong>
      </div>
      <p className="p-muted" style={{ fontSize: 11, marginTop: 14 }}>STEMbridge with Maria · bridgingstemwithmaria.com</p>
    </aside>
  );
}

export function PaymentFailed() {
  const [params] = useSearchParams();
  const batch = params.get('batch');
  return (
    <section className="wrap nb-co" style={{ padding: '60px 40px 100px', maxWidth: 720 }}>
      <p className="eyebrow" style={{ color: '#8A1C12' }}>Payment not completed</p>
      <h1 className="h2">The payment didn't go through.</h1>
      <p className="body" style={{ fontSize: 15, marginTop: 14 }}>No money has been taken for this attempt. If your bank shows a deduction, it is usually reversed automatically within a few days; message us and we'll check.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24 }}>
        <Link className="p-btn" to={batch ? `/checkout?batch=${batch}` : '/programs'}>Try again</Link>
        <Link className="p-btn light" to="/contact">Message us</Link>
      </div>
    </section>
  );
}

function Wait({ text, link }: { text: string; link?: boolean }) {
  return (
    <section className="wrap nb-co" style={{ padding: '80px 40px' }}>
      <p className="body" style={{ fontSize: 16 }}>{text}</p>
      {link && <Link className="p-btn" style={{ marginTop: 16 }} to="/dashboard">Go to my dashboard</Link>}
    </section>
  );
}

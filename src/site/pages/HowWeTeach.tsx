import { useEffect, useRef } from 'react';
import { Art, Cta, KeyGrid, Obj, PageHero } from '../ui';
import type { ObjectName } from '../objects';

const METHOD: [string, string, ObjectName, string][] = [
  ['Understanding before memorising', 'Know why a concept works before applying it. Clear explanation, diagrams and real examples come first.', 'bulb', '#EEE9DF'],
  ['Questioning and exploration', 'Students ask why, how and what if, then work problems out for themselves.', 'molecule', '#E4E9EC'],
  ['Connecting concepts', 'Ideas are linked across topics and subjects, with models and graphs that make them visible.', 'atom', '#E2E8F6'],
  ['Application', 'Maths and Science connected to real situations in health, technology and nature.', 'globe', '#E2E8F6'],
  ['Independent thinking', 'Step-by-step reasoning so unfamiliar questions stop being scary.', 'protractor', '#ECE7E3'],
];
const SUPPORT: [string, string][] = [
  ['Assessment', 'Worksheets, weekly practice and monthly topic-based tests.'],
  ['Feedback for parents', 'Regular reports on progress and where support is needed.'],
  ['Individual attention', 'Small batches, with one-on-one learning when a student needs it.'],
];


/**
 * Two balls share one circular orbit. The small one is faster, so it keeps catching the big one.
 * The balls always travel in opposite directions, meet head-on, squeeze a little and rebound.
 */
function OrbitBalls() {
  const track = useRef<HTMLSpanElement>(null);
  const big = useRef<HTMLSpanElement>(null);
  const small = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const t = track.current, b1 = big.current, b2 = small.current;
    if (!t || !b1 || !b2) return;
    const R1 = 19, R2 = 11;                 // ball radii in px (big, small)
    let a1 = -0.6, a2 = Math.PI - 0.6;      // angles in radians
    let d1 = 1, d2 = -1;                    // rotation directions: always opposite to each other
    const w1 = 0.8, w2 = 2.1;               // rad/s: small is faster
    let squeeze = 0;                        // 0..1 while two balls are touching
    let last = performance.now();
    let raf = 0;
    const wrap = (x: number) => { x = (x + Math.PI) % (2 * Math.PI); if (x < 0) x += 2 * Math.PI; return x - Math.PI; };
    const paint = () => {
      b1.style.setProperty('--a', `${a1}rad`);
      b2.style.setProperty('--a', `${a2}rad`);
      const k = Math.sin(Math.PI * squeeze);
      const sq = `scale(${1 + 0.18 * k}, ${1 - 0.24 * k})`;
      (b1.firstElementChild as HTMLElement).style.transform = sq;
      (b2.firstElementChild as HTMLElement).style.transform = sq;
    };
    paint();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      a1 += d1 * w1 * dt;
      a2 += d2 * w2 * dt;
      const R = t.clientWidth / 2 || 150;
      const contact = 2 * Math.asin(Math.min(1, (R1 + R2) / (2 * R)));
      const gap = wrap(a2 - a1);
      const closing = gap * (d2 * w2 - d1 * w1) < 0;
      if (squeeze === 0 && closing && Math.abs(gap) <= contact) {
        d1 = -d1; d2 = -d2;               // head-on bounce: each one reverses, so they stay opposite
        squeeze = 0.0001;
      }
      if (squeeze > 0) squeeze = squeeze + dt / 0.28 >= 1 ? 0 : squeeze + dt / 0.28;
      paint();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span className="qm-track" ref={track}>
      <span className="qm-ball big" ref={big}><i /></span>
      <span className="qm-ball small" ref={small}><i /></span>
    </span>
  );
}

export default function HowWeTeach() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['How we teach']]}
        eyebrow="Our method"
        title={<>We teach<br />the <span style={{ color: '#2A56F5' }}>why</span></>}
        lead="Five principles shape every live class, in every program."
        art={<Art bg="#FFE36E" style={{ background: '#FFE36E' }} objects={[]}>
          <span className="qm" aria-hidden="true">
            <span className="qm-ring" />
            <OrbitBalls />
            <span className="qm-mark">?</span>
          </span>
        </Art>}
      />
      <section className="wrap sec">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(340px,100%),1fr))', columnGap: 'clamp(20px,3vw,40px)' }}>
          {METHOD.map(([t, d, o, bg], i) => (
            <article key={t} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '16px 0', borderTop: '1px solid #D9DAD7' }}>
              <span className="tile" aria-hidden="true" style={{ width: 64, height: 64, flex: '0 0 auto', background: bg }}>
                <Obj name={o} style={{ left: 12, top: 10, width: 40 }} delay={i * 0.3} />
              </span>
              <div><h2 className="h3">{t}</h2><p className="small">{d}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap sec">
        <p className="eyebrow">Alongside every class</p>
        <KeyGrid rows={SUPPORT} />
      </section>
      <Cta title="See it in a program." primary={['Explore programs', '/programs']} secondary={['Enquire now', '/contact']} />
    </>
  );
}

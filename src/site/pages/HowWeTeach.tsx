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
            <span className="qm-track">
              <i className="qm-ball b1" />
              <i className="qm-ball b2" />
              <i className="qm-spark" />
            </span>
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

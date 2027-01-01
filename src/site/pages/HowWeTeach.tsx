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
        art={<Art image="how-we-teach" bg="linear-gradient(160deg,#EEE9DF,#E6E1D7 45%,#DCE2EC)" objects={[
          { name: 'flask', style: { left: '10%', top: '10%', width: '20%' }, r: -8 },
          { name: 'dna', style: { right: '12%', top: '8%', width: '18%' } },
          { name: 'bulb', style: { left: '38%', top: '30%', width: '26%' } },
          { name: 'pi', style: { left: '8%', bottom: '10%', width: '16%' }, r: 8 },
          { name: 'protractor', style: { right: '8%', bottom: '12%', width: '22%' } },
        ]} />}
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

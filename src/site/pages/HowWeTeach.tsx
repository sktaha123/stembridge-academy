import { Art, Cta, Obj, PageHero } from '../ui';
import type { ObjectName } from '../objects';

const METHOD: [string, string, ObjectName, string][] = [
  ['Conceptual learning', 'The principle first, so unfamiliar questions stop being scary.', 'bulb', '#EEE9DF'],
  ['Visual learning', 'Diagrams, models, graphs and digital tools make ideas visible.', 'atom', '#E2E8F6'],
  ['Critical thinking', 'Students question, analyse and work problems out themselves.', 'molecule', '#E4E9EC'],
  ['Reasoning & problem-solving', 'Connect concepts and apply them, step by step.', 'protractor', '#ECE7E3'],
  ['Real-world connections', 'Maths and Science linked to health, technology and nature.', 'globe', '#E2E8F6'],
  ['Assessment & feedback', 'Worksheets, monthly tests and regular parent updates.', 'pencil', '#EEE9DF'],
  ['Individual attention', 'Small batches and 1:1 options adapt to each learner.', 'cap', '#E8EBF1'],
];

export default function HowWeTeach() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['How we teach']]}
        eyebrow="Our method"
        title={<>We teach<br />the <span style={{ color: '#2A56F5' }}>why</span></>}
        lead="Clear explanation, visuals, reasoning and real examples in every live class."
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
      <Cta title="See it in a program." primary={['Explore programs', '/programs']} secondary={['Enquire now', '/contact']} />
    </>
  );
}

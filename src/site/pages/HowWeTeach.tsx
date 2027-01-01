import { Art, Cta, Obj, PageHero } from '../ui';
import type { ObjectName } from '../objects';

const SECTIONS: [string, string, ObjectName, string][] = [
  ['Conceptual learning', 'Students are guided to understand the principles underneath a subject rather than memorizing information. When the why is clear, the how follows, and unfamiliar questions stop being frightening.', 'bulb', '#FFF0DE'],
  ['Visual learning', 'Diagrams, illustrations, models, graphs and digital teaching tools make complex ideas easier to see and remember, from cells and molecules to forces and functions.', 'atom', '#E6E1FB'],
  ['Critical thinking', 'Learners are encouraged to question information, analyse situations and approach problems independently, instead of waiting to be told the answer.', 'molecule', '#DCE8E1'],
  ['Logical reasoning and problem-solving', 'Students practise approaching unfamiliar questions, connecting concepts and applying what they know, step by step.', 'protractor', '#F5E6F0'],
  ['Real-world connections', 'Mathematics and Science are linked to everyday experience, technology, health, nature and the environment, so learning feels relevant.', 'globe', '#E3ECF8'],
  ['Assessments and progress monitoring', 'Regular worksheets, tests and feedback show what a student understands and which topics need more practice. Parents receive regular updates.', 'pencil', '#F3EEDC'],
  ['Individual attention', 'Different learners need different approaches. Small batches and one-on-one options let us adapt the pace, examples and support to each student.', 'cap', '#ECEAF7'],
];

export default function HowWeTeach() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['How we teach']]}
        eyebrow="Our teaching method"
        title={<>We teach<br />the <span style={{ color: '#5B3FD9' }}>why</span></>}
        lead="Memorising isn't understanding. Every STEMbridge class combines clear explanation, visuals, reasoning and real-world examples, so concepts make sense and stay."
        actions={<a className="btn btn-dark" href="#method">See the method</a>}
        art={<Art bg="linear-gradient(160deg,#F3D7C6,#E9C7D9 45%,#CFC6F2)" objects={[
          { name: 'flask', style: { left: '12%', top: '12%', width: 110 }, r: -8 },
          { name: 'dna', style: { right: '14%', top: '10%', width: 100 } },
          { name: 'bulb', style: { left: '38%', top: '34%', width: 140 } },
          { name: 'pi', style: { left: '10%', bottom: '10%', width: 96 }, r: 8 },
          { name: 'protractor', style: { right: '10%', bottom: '12%', width: 120 } },
        ]} />}
      />

      <section id="method" className="wrap sec" style={{ display: 'grid', gap: 14 }}>
        {SECTIONS.map(([t, d, o, bg], i) => (
          <article key={t} className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'center', padding: 'clamp(22px,3vw,36px)' }}>
            <div aria-hidden="true" style={{ position: 'relative', width: 120, height: 120, borderRadius: 28, background: bg, flex: '0 0 auto' }}>
              <Obj name={o} style={{ left: 18, top: 16, width: 84 }} delay={i * 0.3} />
            </div>
            <div style={{ flex: '1 1 320px' }}>
              <p style={{ margin: 0, fontSize: 12, letterSpacing: '.1em', color: '#6B6E74' }}>0{i + 1}</p>
              <h2 className="h3" style={{ fontSize: 'clamp(22px,2.4vw,30px)', letterSpacing: '-0.03em', margin: '6px 0 10px' }}>{t}</h2>
              <p className="body" style={{ fontSize: 15, maxWidth: 680 }}>{d}</p>
            </div>
          </article>
        ))}
      </section>

      <Cta title="See it in a program." primary={['Explore programs', '/programs']} secondary={['Enquire now', '/contact']} />
    </>
  );
}

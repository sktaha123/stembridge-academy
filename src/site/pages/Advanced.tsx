import { hasImage, imageUrl } from '../images';
import { useState } from 'react';
import { ADV_DELIVERY, ADV_MONTHS, ADV_SUBJECTS, CLASS_STEPS } from '../content';
import { PriceCard } from '../Pricing';
import { Art, Cta, FlowSteps, Journey, KeyGrid, Obj, PageHero, SecHead } from '../ui';
import type { ObjectName } from '../objects';

const SUBJ = [
  { key: 'bio', label: 'Biology', color: '#0E1B2E', bg: '#E4E9EC' },
  { key: 'chem', label: 'Chemistry', color: '#4D5F84', bg: '#EEE9DF' },
  { key: 'phy', label: 'Physics', color: '#2A56F5', bg: '#E2E8F6' },
  { key: 'math', label: 'Maths', color: '#8196BE', bg: '#ECE7E3' },
] as const;
type Key = (typeof SUBJ)[number]['key'];


const SUBJ_IMG = ['subject-biology', 'subject-chemistry', 'subject-physics', 'subject-maths'];

export default function Advanced() {
  const [focus, setFocus] = useState<Key | null>(null);

  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Advanced']]}
        eyebrow={<><span className="pill tag-dark" style={{ padding: '4px 10px', marginRight: 8, letterSpacing: 0, textTransform: 'none', fontSize: 11 }}>Open</span>Winter Batch 2027</>}
        title={<>Advanced<br />Program</>}
        lead="Biology, Chemistry, Physics and Maths for Standards 8–12: from middle school to board and entrance-exam foundations."
        actions={[['Register now', '/registration?program=advanced'], ['See roadmap', '#roadmap']]}
        art={<Art image="program-advanced" bg="linear-gradient(150deg,#E2E8F6,#C8BDF3)" objects={[
          { name: 'dna', style: { left: '8%', top: '10%', width: '18%' }, r: -12 },
          { name: 'flask', style: { right: '10%', top: '8%', width: '20%' }, r: 8 },
          { name: 'atom', style: { left: '38%', top: '32%', width: '26%' } },
          { name: 'pi', style: { left: '10%', bottom: '10%', width: '16%' }, r: -8 },
          { name: 'protractor', style: { right: '8%', bottom: '12%', width: '22%' } },
        ]} />}
        stats={[['Std 8–12', 'One syllabus, depth per standard'], ['4', 'Subjects'], ['20', 'Monthly themes'], ['11', 'Classes a month, per subject'], ['1 to 4', 'Subjects of your choice'], ['5', 'Months']]}
      />

      <section className="wrap sec">
        <div className="grid" style={{ ['--min' as string]: '220px' }}>
          {ADV_SUBJECTS.map((x, i) => (
            <div key={x.name} className={hasImage(SUBJ_IMG[i]) ? 'subj-card' : 'subj'}>
              {hasImage(SUBJ_IMG[i])
                ? <img src={imageUrl(SUBJ_IMG[i])} alt="" loading="lazy" decoding="async" />
                : <span className="tile" aria-hidden="true" style={{ width: 72, height: 72, flex: '0 0 auto', background: SUBJ[i].bg }}>
                    <Obj name={x.obj as ObjectName} style={{ left: 12, top: 10, width: 48 }} delay={i * 0.3} />
                  </span>}
              <div><h2 className="h3">{x.name}</h2><p className="small">{x.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="fees" className="wrap sec split" style={{ alignItems: 'center', scrollMarginTop: 16 }}>
        <div>
          <p className="eyebrow">Fees</p>
          <h2 className="h2">One to four subjects</h2>
          <p className="body" style={{ marginTop: 14, maxWidth: 440 }}>Pick any one or two of Mathematics, Physics, Chemistry and Biology for 5 months. For three or four subjects, follow a 10-month pathway: two subjects in the first 5 months and the rest in the next 5. Each subject has 11 classes a month. Pay for 1, 3 or 5 months at a time.</p>
        </div>
        <PriceCard slug="advanced" title="Monthly fees" action={['Choose subjects and register', '/registration?program=advanced']} />
      </section>

      <section id="roadmap" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <SecHead eyebrow="Five-month roadmap" title="20 themes, one per subject each month" action={
          <div className="tabs" role="tablist" aria-label="Show monthly outcomes for">
            <button role="tab" aria-selected={focus === null} onClick={() => setFocus(null)}>All</button>
            {SUBJ.map((s) => <button key={s.key} role="tab" aria-selected={focus === s.key} onClick={() => setFocus(s.key)}>{s.label}</button>)}
          </div>
        } />
        <div className="panel scroll-x" style={{ padding: '6px clamp(12px,2.4vw,24px)' }}>
          {focus === null ? (
            <table className="tbl syl wide">
              <thead><tr><th style={{ width: 70 }}>Month</th>{SUBJ.map((s) => <th key={s.key}><span className="dotc" style={{ background: s.color }} />{s.label}</th>)}</tr></thead>
              <tbody>{ADV_MONTHS.map((m, i) => (
                <tr key={i}>
                  <td><span className="num" style={{ background: i === 4 ? '#0E1B2E' : '#F0F1EE', color: i === 4 ? '#fff' : '#0F1729' }}>{i + 1}</span></td>
                  {SUBJ.map((s) => <td key={s.key} data-label={s.label}><strong style={{ fontWeight: 500 }}>{m[s.key][0]}</strong></td>)}
                </tr>
              ))}</tbody>
            </table>
          ) : (
            <table className="tbl syl">
              <thead><tr><th style={{ width: 70 }}>Month</th><th>Theme</th><th>By the end of the month</th></tr></thead>
              <tbody>{ADV_MONTHS.map((m, i) => (
                <tr key={i}>
                  <td><span className="num" style={{ background: SUBJ.find((s) => s.key === focus)!.bg }}>{i + 1}</span></td>
                  <td><strong>{m[focus][0]}</strong></td>
                  <td data-label="Outcome"><span style={{ fontSize: 13.5, color: '#3B3D42' }}>{m[focus][1]}</span></td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      </section>


      <section className="wrap sec">
        <div className="band on-dark">
          <span className="deco-sm"><Obj name="bulb" style={{ right: 20, top: -8, width: 72 }} /></span>
          <h2 className="h2" style={{ marginBottom: 14 }}>Classes and progress</h2>
          <FlowSteps items={CLASS_STEPS} dark />
        </div>
      </section>

      <section className="wrap sec">
        <p className="eyebrow">Five months at a glance</p>
        <Journey final="Final assessment" />
        <div style={{ height: 20 }} />
        <KeyGrid rows={ADV_DELIVERY.filter(([k]) => k !== 'Subjects' && k !== 'Duration')} />
        <div style={{ marginTop: 14 }}>
          <p className="note">Depth, examples and test difficulty adapt to each learner's board, standard and pace. Entrance-exam content is foundational and does not replace dedicated exam preparation.</p>
        </div>
      </section>

      <Cta title="Reserve a seat for the winter batch." primary={['Register now', '/registration?program=advanced']} secondary={['Book a free demo', '/free-demo?program=advanced']} />
    </>
  );
}

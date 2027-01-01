import { useState } from 'react';
import { ADV_BY_STANDARD, ADV_DELIVERY, ADV_MONTHS, ADV_SUBJECTS, CLASS_STEPS } from '../content';
import { Art, Cta, FlowSteps, Journey, KeyGrid, Obj, PageHero, SecHead } from '../ui';
import type { ObjectName } from '../objects';

const SUBJ = [
  { key: 'bio', label: 'Biology', color: '#1F8A70', bg: '#E4E9EC' },
  { key: 'chem', label: 'Chemistry', color: '#C27A1A', bg: '#EEE9DF' },
  { key: 'phy', label: 'Physics', color: '#2A56F5', bg: '#E2E8F6' },
  { key: 'math', label: 'Maths', color: '#7A4FB8', bg: '#ECE7E3' },
] as const;
type Key = (typeof SUBJ)[number]['key'];

const DEPTH = ['Cells and microorganisms', 'Organelles and their functions', 'Diffusion and osmosis', 'Structure and function in depth', 'Cell cycle and division'];

export default function Advanced() {
  const [focus, setFocus] = useState<Key | null>(null);
  const [std, setStd] = useState(2);

  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Advanced']]}
        eyebrow={<><span className="pill tag-dark" style={{ padding: '4px 10px', marginRight: 8, letterSpacing: 0, textTransform: 'none', fontSize: 11 }}>Open</span>Winter Batch 2027</>}
        title={<>Advanced<br />Program</>}
        lead="Biology, Chemistry, Physics and Maths for Standards 8–12: from middle school to board and entrance-exam foundations."
        actions={[['Register now', '/checkout?program=advanced'], ['See roadmap', '#roadmap']]}
        art={<Art image="program-advanced" bg="linear-gradient(150deg,#E2E8F6,#C8BDF3)" objects={[
          { name: 'dna', style: { left: '8%', top: '10%', width: '18%' }, r: -12 },
          { name: 'flask', style: { right: '10%', top: '8%', width: '20%' }, r: 8 },
          { name: 'atom', style: { left: '38%', top: '32%', width: '26%' } },
          { name: 'pi', style: { left: '10%', bottom: '10%', width: '16%' }, r: -8 },
          { name: 'protractor', style: { right: '8%', bottom: '12%', width: '22%' } },
        ]} />}
        stats={[['Std 8–12', 'One syllabus, depth per standard'], ['4', 'Subjects'], ['20', 'Monthly themes'], ['3 × 60′', 'Classes a week, per subject'], ['5', 'Months']]}
      />

      <section className="wrap sec">
        <div className="grid" style={{ ['--min' as string]: '220px' }}>
          {ADV_SUBJECTS.map((x, i) => (
            <div key={x.name} className="subj">
              <span className="tile" aria-hidden="true" style={{ width: 72, height: 72, flex: '0 0 auto', background: SUBJ[i].bg }}>
                <Obj name={x.obj as ObjectName} style={{ left: 12, top: 10, width: 48 }} delay={i * 0.3} />
              </span>
              <div><h2 className="h3">{x.name}</h2><p className="small">{x.text}</p></div>
            </div>
          ))}
        </div>
        <div className="pills" style={{ marginTop: 22 }}>
          {['Demonstrations', 'Case studies & puzzles', 'Visual models', 'Quick quizzes', 'Real-world links', 'Ask anything'].map((t) => <span key={t} className="pill">{t}</span>)}
        </div>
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

      <section className="wrap sec split" style={{ alignItems: 'center' }}>
        <div>
          <p className="eyebrow">Same topic, deeper every year</p>
          <h2 className="h2">Each standard goes further</h2>
          <p className="body" style={{ marginTop: 12, maxWidth: 420 }}>Example: cell biology. Tap a standard.</p>
          <div className="panel" style={{ marginTop: 18, padding: 18 }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: '#6B6E74' }}>STD {ADV_BY_STANDARD[std].std}</p>
            <p style={{ margin: '4px 0 8px', fontSize: 18, fontWeight: 600 }}>{DEPTH[std]}</p>
            <p className="small">{ADV_BY_STANDARD[std].text}</p>
          </div>
        </div>
        <div role="tablist" aria-label="Standard" style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 'clamp(200px,22vw,260px)' }}>
          {ADV_BY_STANDARD.map((b, i) => (
            <button key={b.std} role="tab" aria-selected={i === std} onClick={() => setStd(i)}
              style={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', flex: 1, minWidth: 0, height: `${36 + i * 16}%`, borderRadius: 16, padding: 10, display: 'flex', alignItems: 'flex-end', fontSize: 'clamp(16px,2vw,22px)', fontWeight: 600, background: i === std ? '#0E1B2E' : ['#E2E8F6', '#CDD8F4', '#B3C4EE', '#93ABE6', '#7893DC'][i], color: i === std ? '#fff' : '#0F1729', transition: 'background .2s' }}>
              {b.std}
            </button>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="band on-dark">
          <span className="deco-sm"><Obj name="bulb" style={{ right: 20, top: -8, width: 72 }} /></span>
          <h2 className="h2" style={{ marginBottom: 14 }}>How every class works</h2>
          <FlowSteps items={CLASS_STEPS} dark />
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Five months at a glance" title="How progress is measured" />
        <Journey final="Final assessment" />
        <div style={{ height: 20 }} />
        <KeyGrid rows={ADV_DELIVERY.filter(([k]) => k !== 'Subjects' && k !== 'Duration')} />
        <div style={{ marginTop: 14 }}>
          <p className="note">Depth, examples and test difficulty adapt to each learner's board, standard and pace. Entrance-exam content is foundational and does not replace dedicated exam preparation.</p>
        </div>
      </section>

      <Cta title="Reserve a seat for the winter batch." primary={['Register now', '/checkout?program=advanced']} secondary={['Ask on WhatsApp', 'https://wa.me/918169872466']} />
    </>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ADV_BY_STANDARD, ADV_DELIVERY, ADV_DEPTH, ADV_FUN, ADV_MONTHS, ADV_SUBJECTS, CLASS_STEPS, WHY } from '../content';
import { Art, Cta, IconCards, KeyTable, Obj, PageHero, SecHead, Steps } from '../ui';
import type { ObjectName } from '../objects';

const SUBJ = [
  { key: 'bio', label: 'Biology', color: '#1E5A3C', bg: '#DCE8E1' },
  { key: 'chem', label: 'Chemistry', color: '#7A3E00', bg: '#FFF0DE' },
  { key: 'phy', label: 'Physics', color: '#3F2A9E', bg: '#E6E1FB' },
  { key: 'math', label: 'Maths', color: '#7A2457', bg: '#F5E6F0' },
] as const;

export default function Advanced() {
  const [subject, setSubject] = useState<(typeof SUBJ)[number]['key']>('bio');
  const s = SUBJ.find((x) => x.key === subject)!;

  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Advanced Program']]}
        eyebrow={<><span className="pill" style={{ background: '#18191B', color: '#fff', border: 0, padding: '5px 12px', marginRight: 8, letterSpacing: 0, textTransform: 'none' }}>Open</span>Winter Batch 2027 registration</>}
        title={<>Advanced<br />Program</>}
        lead="A structured five-month live online programme in Biology, Chemistry, Physics and Maths for Standards 8–12. It strengthens conceptual understanding, scientific reasoning and problem-solving, from middle school through to board and entrance-exam foundations."
        actions={<><Link className="btn btn-dark" to="/checkout?program=advanced">Register now</Link><a className="btn btn-light" href="#roadmap">View roadmap</a></>}
        art={<Art bg="linear-gradient(150deg,#E6E1FB,#C8BDF3)" objects={[
          { name: 'dna', style: { left: '10%', top: '12%', width: 110 }, r: -12 },
          { name: 'flask', style: { right: '12%', top: '10%', width: 120 }, r: 8 },
          { name: 'atom', style: { left: '38%', top: '38%', width: 140 } },
          { name: 'pi', style: { left: '12%', bottom: '10%', width: 96 }, r: -8 },
          { name: 'protractor', style: { right: '10%', bottom: '14%', width: 120 } },
        ]} />}
      />

      <section className="wrap" style={{ paddingTop: 50 }}>
        <div className="grid" style={{ ['--min' as string]: '200px' }}>
          {[['Std 8–12', 'Target learners'], ['4', 'Subjects: Bio, Chem, Phy, Maths'], ['3×', 'Live 60-minute classes a week, per subject'], ['5', 'Months']].map(([n, t], i) => (
            <div key={t} className={i === 3 ? 'card-dark' : 'card'}>
              <p style={{ margin: 0, fontSize: 40, fontWeight: 600, letterSpacing: '-0.04em' }}>{n}</p>
              <p className="body" style={{ marginTop: 8, fontSize: 13 }}>{t}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <SecHead title={<>Four core subjects,<br />taught at each standard's level</>} text="All standards follow one shared syllabus, with teaching depth adjusted to each learner's grade, current curriculum and academic goals." />
        <div className="grid" style={{ ['--min' as string]: '240px' }}>
          {ADV_SUBJECTS.map((x, i) => (
            <div key={x.name} className="card lift" style={{ padding: 12 }}>
              <div aria-hidden="true" style={{ position: 'relative', height: 150, borderRadius: 20, background: SUBJ[i].bg }}>
                <Obj name={x.obj as ObjectName} style={{ left: 'calc(50% - 48px)', top: 24, width: 96 }} />
              </div>
              <div style={{ padding: '18px 12px 12px' }}>
                <h3 className="h3">{x.name}</h3>
                <p className="body">{x.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="card-dark" style={{ borderRadius: 36, padding: 'clamp(28px,5vw,56px)', position: 'relative', overflow: 'hidden' }}>
          <Obj name="bulb" style={{ right: 30, top: -10, width: 90 }} />
          <h2 className="h2" style={{ color: '#fff', marginBottom: 32 }}>How every class works</h2>
          <Steps items={CLASS_STEPS} min={220} dark />
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Learning the fun way" title={<>Learning that feels<br />like fun, not pressure</>} text="Every class mixes clear teaching with demonstrations, puzzles and real-life examples, so concepts make sense and stay with students." />
        <Steps items={ADV_FUN} min={300} />
      </section>

      <section className="wrap sec">
        <div className="card" style={{ borderRadius: 36, padding: 'clamp(28px,5vw,56px)', display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'center' }}>
          <div style={{ flex: '1 1 320px' }}>
            <p className="eyebrow">One topic, five levels of depth</p>
            <h2 className="h2" style={{ fontSize: 'clamp(28px,3.4vw,44px)' }}>Same topic each month. Deeper at every standard.</h2>
            <p className="body" style={{ marginTop: 16 }}>Every standard studies the same core topics each month. What changes is the depth: each standard goes further, with harder questions and more formal reasoning. Example: cell biology.</p>
          </div>
          <div style={{ flex: '1 1 300px', minWidth: 0, display: 'flex', alignItems: 'flex-end', gap: 6, height: 280 }} aria-label="Example: cell biology by standard">
            {ADV_DEPTH.map((d, i) => (
              <div key={d.std} style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere', height: `${40 + i * 15}%`, borderRadius: 18, background: ['#DCE8E1', '#C9DDD1', '#B4CFBF', '#9BB0A5', '#18191B'][i], color: i === 4 ? '#fff' : '#0E1A14', padding: 12, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <strong style={{ fontSize: 13 }}>Std {d.std}</strong>
                <span style={{ fontSize: 11, lineHeight: 1.35 }}>{d.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="wrap sec">
        <SecHead eyebrow="Five-month roadmap" title={<>Month by month,<br />all four subjects together</>} />
        <div role="tablist" aria-label="Subject" style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 4, background: '#fff', borderRadius: 999, padding: 5, marginBottom: 18 }}>
          {SUBJ.map((x) => (
            <button key={x.key} role="tab" aria-selected={x.key === subject} onClick={() => setSubject(x.key)}
              style={{ font: 'inherit', fontSize: 14, fontWeight: 500, border: 0, borderRadius: 999, padding: '12px 20px', minHeight: 44, cursor: 'pointer', background: x.key === subject ? '#18191B' : 'transparent', color: x.key === subject ? '#fff' : '#111214' }}>
              {x.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          {ADV_MONTHS.map((m, i) => {
            const [title, outcome] = m[subject];
            return (
              <div key={i} className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', padding: '22px 24px' }}>
                <span className="num" style={{ background: i === 4 ? '#18191B' : s.bg, color: i === 4 ? '#fff' : s.color }}>{i + 1}</span>
                <div style={{ flex: '1 1 260px' }}>
                  <p style={{ margin: 0, fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', color: '#6B6E74' }}>Month {i + 1} · {s.label}</p>
                  <h3 className="h3" style={{ margin: '4px 0 0' }}>{title}</h3>
                </div>
                <p className="body" style={{ flex: '1 1 320px' }}><strong style={{ color: '#111214', fontWeight: 500 }}>Monthly outcome: </strong>{outcome}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="wrap sec" style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <div className="card" style={{ flex: '1 1 460px' }}>
          <h2 className="h3" style={{ fontSize: 26, marginBottom: 12 }}>Delivery &amp; assessment</h2>
          <KeyTable rows={ADV_DELIVERY} />
        </div>
        <div className="card" style={{ flex: '1 1 420px' }}>
          <h2 className="h3" style={{ fontSize: 26, marginBottom: 16 }}>Teaching approach by standard</h2>
          <div style={{ display: 'grid', gap: 8 }}>
            {ADV_BY_STANDARD.map((b, i) => (
              <div key={b.std} style={{ display: 'flex', gap: 14, alignItems: 'center', background: ['#FFF0DE', '#E6E1FB', '#DCE8E1', '#F5E6F0', '#E3ECF8'][i], borderRadius: 16, padding: '12px 16px' }}>
                <strong style={{ fontSize: 20, width: 34 }}>{b.std}</strong>
                <span style={{ fontSize: 13, lineHeight: 1.5 }}>{b.text}</span>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 16 }}>Topic depth, examples and assessment difficulty are adapted to each learner's school board, standard and pace. Entrance-exam content is foundational and supports, but does not replace, dedicated exam preparation.</p>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Why STEMbridge" title="Understand deeply. Perform naturally." />
        <IconCards items={WHY} />
      </section>

      <Cta eyebrow="Registration open · Standards 8–12" title="Reserve your seat for the winter batch." text="Send us your details and our team will contact you with the next steps and complete details." primary={['Register now', '/checkout?program=advanced']} secondary={['Ask on WhatsApp', 'https://wa.me/918169872466']} />
    </>
  );
}

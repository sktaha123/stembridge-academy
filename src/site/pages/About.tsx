import { Art, Cta, Obj, PageHero, SecHead, Steps } from '../ui';

const APPROACH: [string, string][] = [
  ['Understanding before memorization', 'Students should understand why a concept works before being expected to memorize or apply it.'],
  ['Questioning and exploration', 'We encourage learners to ask why, how and what if.'],
  ['Connecting concepts', 'We help students understand the relationships between different subjects and ideas.'],
  ['Application-based learning', 'Classroom knowledge is connected with practical situations and real-world examples.'],
  ['Independent thinking', 'Students learn to approach unfamiliar questions and develop their own reasoning.'],
];

export default function About() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['About us']]}
        eyebrow="About STEMbridge"
        title={<>Bridging knowing<br />and understanding</>}
        lead="STEMbridge Academy was established to create a learning environment where students develop a deeper understanding of Mathematics and Science. We aim to bridge the gap between knowing information and genuinely understanding it."
        art={<Art bg="linear-gradient(160deg,#ECEAF7,#D3CDEF)" objects={[
          { name: 'atom', style: { left: '12%', top: '12%', width: 120 } },
          { name: 'bulb', style: { right: '14%', top: '14%', width: 110 } },
          { name: 'books', style: { left: '30%', bottom: '10%', width: 160 } },
        ]} />}
      />

      <section className="wrap sec">
        <p className="eyebrow">Our commitment</p>
        <div className="pills">
          {['Strong conceptual foundations', 'Scientific curiosity', 'Logical reasoning', 'Critical thinking', 'Independent learning', 'Real-world applications'].map((t) => <span key={t} className="pill" style={{ fontSize: 15, padding: '12px 20px' }}>{t}</span>)}
        </div>
      </section>

      <section className="wrap sec">
        <div className="grid" style={{ ['--min' as string]: '340px' }}>
          <div className="card" style={{ borderRadius: 32, padding: 40 }}>
            <p className="eyebrow">Our vision</p>
            <p style={{ margin: 0, fontSize: 'clamp(20px,2vw,26px)', lineHeight: 1.4, fontWeight: 500, letterSpacing: '-0.02em' }}>To nurture curious, confident and independent learners who understand the world through scientific thinking, mathematical reasoning and meaningful exploration.</p>
          </div>
          <div className="card-dark" style={{ borderRadius: 32, padding: 40 }}>
            <p className="eyebrow" style={{ color: '#A3A5AB' }}>Our mission</p>
            <p style={{ margin: 0, fontSize: 'clamp(20px,2vw,26px)', lineHeight: 1.4, fontWeight: 500, letterSpacing: '-0.02em' }}>To make STEM education more meaningful, accessible and conceptually strong through structured learning experiences and individualized academic guidance.</p>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Our educational approach" title="Five principles behind every class" />
        <Steps items={APPROACH} min={280} />
      </section>

      <section id="founder" className="wrap sec" style={{ display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
        <div style={{ flex: '0 1 420px', position: 'relative', height: 480 }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: 36, background: 'linear-gradient(160deg,#ECEAF7,#D3CDEF)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3F3486', fontSize: 14, fontWeight: 500 }}>[Photo of Maria Shaikh]</div>
          <Obj name="cap" style={{ right: -20, top: 30, width: 110 }} r={10} />
          <Obj name="pencil" style={{ left: -16, top: 120, width: 90 }} r={-20} />
          <div style={{ position: 'absolute', left: -20, bottom: 40, background: 'rgba(255,255,255,.85)', backdropFilter: 'blur(10px)', border: '1px solid #fff', borderRadius: 22, padding: '16px 20px', boxShadow: '0 20px 40px -20px rgba(0,0,0,.3)' }}>
            <p style={{ margin: 0, fontSize: 30, fontWeight: 600, letterSpacing: '-0.03em' }}>8+ years</p>
            <p style={{ margin: '2px 0 0', fontSize: 13, color: '#3B3D42' }}>teaching Maths and Science</p>
          </div>
        </div>
        <div style={{ flex: '1 1 420px' }}>
          <p className="eyebrow">Meet the founder</p>
          <h2 className="h2" style={{ fontSize: 'clamp(40px,4.6vw,64px)', marginBottom: 18 }}>Maria Shaikh</h2>
          <div className="pills" style={{ marginBottom: 24 }}>
            <span className="pill">Founder, STEMbridge Academy</span>
            <span className="pill">Postgraduate in Biochemistry</span>
            <span className="pill">8+ years teaching Maths and Science</span>
          </div>
          <p className="body" style={{ fontSize: 15 }}>Maria teaches Mathematics and Science, with a strong interest in conceptual STEM education, scientific reasoning and interdisciplinary learning. She founded STEMbridge to create an environment where students learn to understand rather than simply memorize.</p>
          <p style={{ margin: '24px 0 0', fontSize: 'clamp(19px,1.8vw,24px)', lineHeight: 1.45, fontWeight: 500, letterSpacing: '-0.02em' }}>“[Maria's founder message on curiosity, independent thinking and meaningful education.]”</p>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Who we serve" title={<>School-going, homeschooled<br />and advanced learners</>} text="We support students from regular schools and homeschooling families, as well as learners seeking advanced academic development, in India and internationally." />
      </section>

      <Cta title="Every great journey begins with curiosity." primary={['Explore programs', '/programs']} secondary={['Enquire now', '/contact']} />
    </>
  );
}

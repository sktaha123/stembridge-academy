import { Art, Cta, Obj, PageHero, Rows, SecHead } from '../ui';

const APPROACH: [string, string][] = [
  ['Understanding before memorising', 'Know why a concept works before applying it.'],
  ['Questioning and exploration', 'Ask why, how and what if.'],
  ['Connecting concepts', 'See how subjects and ideas relate.'],
  ['Application', 'Link lessons to real situations.'],
  ['Independent thinking', 'Reason through unfamiliar questions.'],
];

export default function About() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['About']]}
        eyebrow="About STEMbridge"
        title={<>From knowing<br />to understanding</>}
        lead="An online academy for Maths and Science, built to close the gap between knowing information and truly understanding it."
        art={<Art image="about" bg="linear-gradient(160deg,#E8EBF1,#DCE2EC)" objects={[
          { name: 'atom', style: { left: '10%', top: '12%', width: '22%' } },
          { name: 'bulb', style: { right: '12%', top: '12%', width: '20%' } },
          { name: 'books', style: { left: '32%', bottom: '8%', width: '32%' } },
        ]} />}
      />

      <section className="wrap sec split">
        <div style={{ borderTop: '1px solid #D9DAD7', paddingTop: 18 }}>
          <p className="eyebrow">Vision</p>
          <p style={{ margin: 0, fontSize: 'clamp(18px,1.8vw,22px)', lineHeight: 1.45, fontWeight: 500, letterSpacing: '-0.02em' }}>Curious, confident, independent learners who understand the world through scientific and mathematical thinking.</p>
        </div>
        <div style={{ borderTop: '1px solid #D9DAD7', paddingTop: 18 }}>
          <p className="eyebrow">Mission</p>
          <p style={{ margin: 0, fontSize: 'clamp(18px,1.8vw,22px)', lineHeight: 1.45, fontWeight: 500, letterSpacing: '-0.02em' }}>Make STEM education meaningful, accessible and conceptually strong, with structure and individual guidance.</p>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead title="Five principles" />
        <Rows items={APPROACH} min={220} />
      </section>

      <section id="founder" className="wrap sec split" style={{ alignItems: 'center' }}>
        <div style={{ position: 'relative' }}>
          <div className="tile" style={{ height: 'clamp(280px,32vw,400px)', background: 'linear-gradient(160deg,#E8EBF1,#DCE2EC)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3F3486', fontSize: 13 }}>[Photo of Maria Shaikh]</div>
          <Obj name="cap" style={{ right: -8, top: -14, width: 'clamp(70px,8vw,100px)' }} r={10} />
          <Obj name="pencil" style={{ left: -10, bottom: 40, width: 70 }} r={-20} />
        </div>
        <div>
          <p className="eyebrow">Founder</p>
          <h2 className="h2" style={{ fontSize: 'clamp(34px,4.4vw,58px)' }}>Maria Shaikh</h2>
          <div className="stats" style={{ marginTop: 18 }}>
            <div><b>8+</b><span>Years teaching</span></div>
            <div><b>PG</b><span>Biochemistry</span></div>
            <div><b>Gr 4 → Uni</b><span>Maths &amp; Science</span></div>
          </div>
          <p className="body" style={{ marginTop: 16, maxWidth: 460 }}>Interested in conceptual STEM, scientific reasoning and interdisciplinary learning, Maria started STEMbridge so students learn to understand rather than memorise.</p>
        </div>
      </section>

      <Cta title="Every great journey begins with curiosity." primary={['Explore programs', '/programs']} secondary={['Enquire now', '/contact']} />
    </>
  );
}

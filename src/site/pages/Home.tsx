import { Link } from 'react-router-dom';
import { Art, Cta, FlowSteps, LevelChart, Marquee, Monogram, Obj, ProgramCards, SecHead } from '../ui';
import type { ObjectName } from '../objects';

const FLOW: [string, string][] = [
  ['Understand needs', 'A conversation about the learner.'],
  ['Set objectives', 'Clear goals for the term.'],
  ['Choose a program', 'Batch, 1:1 or exam prep.'],
  ['Live sessions', 'Small, interactive, online.'],
  ['Assess progress', 'Practice and monthly tests.'],
  ['Feedback', 'Reports and guidance for parents.'],
];
const TOPICS = ['Algebra', 'Cell biology', 'Chemical bonding', 'Electromagnetism', 'Fractions', 'Genetics', 'Optics', 'Trigonometry', 'Thermodynamics', 'Statistics', 'Human physiology', 'Calculus', 'Periodic table', 'Forces & motion'];
const SUBJECTS: [string, ObjectName][] = [['Biology', 'dna'], ['Chemistry', 'flask'], ['Physics', 'atom'], ['Mathematics', 'pi']];

function InlinePill({ bg, w, children }: { bg: string; w: string; children: React.ReactNode }) {
  return (
    <span aria-hidden="true" style={{ position: 'relative', display: 'inline-block', width: w, height: '.74em', borderRadius: 999, overflow: 'hidden', background: bg, verticalAlign: 'middle', margin: '0 .08em' }}>
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <section className="wrap float-ok" style={{ textAlign: 'center', paddingTop: 'clamp(28px,4.4vw,56px)' }}>
        <h1 className="h1" style={{ fontSize: 'clamp(40px,7vw,104px)' }}>
          Building Thinkers,<br />
          <InlinePill bg="#E2E8F6" w="1.9em">
            <Obj name="flask" style={{ left: '8%', top: '8%', width: '30%' }} r={-8} />
            <Obj name="atom" style={{ left: '36%', top: '4%', width: '34%' }} delay={0.4} />
            <Obj name="pencil" style={{ left: '66%', top: '10%', width: '30%' }} r={-10} delay={0.8} />
          </InlinePill>
          {' '}Not Just{' '}
          <InlinePill bg="#0E1B2E" w="1.3em">
            <Obj name="molecule" style={{ left: '22%', top: '6%', width: '56%' }} />
          </InlinePill>
          <br />Learners.
        </h1>
        <p className="lead" style={{ margin: '18px auto 0', maxWidth: 460 }}>Live online Maths and Science that teaches the why behind every concept.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 22 }}>
          <a className="btn btn-dark" href="#programs">Explore programs</a>
          <Link className="btn btn-light" to="/contact">Enquire now</Link>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 'clamp(28px,4vw,48px)' }}>
        <div className="home-vis float-ok">
          <Art image="home-hero" className="tile" bg="linear-gradient(160deg,#EEE9DF,#E6E1D7 45%,#DCE2EC)" style={{ height: 'clamp(220px,26vw,320px)' }} objects={[
            { name: 'dna', style: { left: '6%', top: '12%', width: '13%' } },
            { name: 'cap', style: { left: '22%', bottom: '8%', width: '17%' }, r: -8 },
            { name: 'books', style: { left: '44%', top: '30%', width: '18%' } },
            { name: 'flask', style: { right: '20%', top: '8%', width: '13%' }, r: 8 },
            { name: 'globe', style: { right: '4%', bottom: '10%', width: '14%' } },
            { name: 'pencil', style: { left: '30%', top: '8%', width: '10%' }, r: -24 },
          ]}>
            <span className="sm-hide" style={{ position: 'absolute', left: 16, bottom: 16, display: 'flex', gap: 6, flexWrap: 'wrap', zIndex: 2 }}>
              {['Live & interactive', 'Small batches', 'India + international'].map((t) => <span key={t} className="pill" style={{ background: 'rgba(255,255,255,.8)', border: 0, fontSize: 12 }}>{t}</span>)}
            </span>
          </Art>
          <div className="tile home-dark" style={{ color: '#fff', padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 220 }}>
            <p className="eyebrow" style={{ color: '#A9B3C6', margin: 0 }}>Subjects</p>
            <ul style={{ listStyle: 'none', margin: '12px 0', padding: 0 }}>
              {SUBJECTS.map(([t, o]) => (
                <li key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderTop: '1px solid rgba(255,255,255,.1)', fontSize: 15, fontWeight: 500 }}>
                  <span style={{ position: 'relative', width: 26, height: 26 }}><Obj name={o} style={{ inset: 0, width: 26 }} float={false} /></span>{t}
                </li>
              ))}
            </ul>
            <p className="small" style={{ color: '#A9B3C6' }}><b style={{ color: '#fff', fontSize: 20, fontWeight: 600 }} data-count="">8+</b> years teaching, Grade 4 to university</p>
          </div>
        </div>
      </section>

      <section className="sec no-rv" style={{ paddingTop: 'clamp(28px,4vw,48px)' }}>
        <Marquee items={TOPICS} />
      </section>

      <section className="wrap sec" style={{ textAlign: 'center' }}>
        <p className="eyebrow">Our philosophy</p>
        <h2 className="h2" style={{ maxWidth: 860, margin: '0 auto', fontSize: 'clamp(28px,4vw,54px)', lineHeight: 1.12 }}>
          Memorising{' '}
          <InlinePill bg="#EEE9DF" w="1.5em">
            <Obj name="bulb" style={{ left: '14%', top: '6%', width: '34%' }} />
            <Obj name="books" style={{ left: '52%', top: '14%', width: '36%' }} delay={0.5} />
          </InlinePill>
          {' '}isn't understanding. We teach the <span style={{ color: '#2A56F5' }}>why</span> behind every concept.
        </h2>
        <div className="pills" style={{ justifyContent: 'center', marginTop: 24 }}>
          {['Question', 'Reason', 'Connect', 'Investigate'].map((t) => <span key={t} className="pill">{t}</span>)}
          <span className="pill tag-dark">Apply</span>
        </div>
      </section>

      <section id="programs" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <SecHead eyebrow="Find the right fit" title="One academy, Grade 4 to university" action={<Link className="btn btn-light" to="/programs">Compare programs</Link>} />
        <LevelChart />
        <div style={{ height: 'clamp(24px,3vw,40px)' }} />
        <ProgramCards />
      </section>

      <section className="wrap sec">
        <div className="band on-dark">
          <div className="sec-head"><h2 className="h2">How learning works</h2><p className="small">Adapted to each program.</p></div>
          <FlowSteps items={FLOW} dark />
        </div>
      </section>

      <section id="about" className="wrap sec">
        <div className="split" style={{ alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Monogram initials="MS" height="clamp(280px,32vw,400px)" />
            <div style={{ position: 'absolute', left: 14, bottom: 14, background: 'rgba(255,255,255,.94)', borderRadius: 18, padding: '12px 16px' }}>
              <p style={{ margin: 0, fontSize: 24, fontWeight: 600, letterSpacing: '-0.03em' }}>8+ years</p>
              <p className="small" style={{ fontSize: 12 }}>teaching Maths and Science</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Meet the founder</p>
            <h2 className="h2" style={{ fontSize: 'clamp(34px,4.4vw,58px)' }}>Maria Shaikh</h2>
            <div className="pills" style={{ margin: '16px 0 18px' }}>
              <span className="pill">Postgraduate in Biochemistry</span>
              <span className="pill">Maths &amp; Science, Grade 4 → University</span>
            </div>
            <p className="lead">Maria founded STEMbridge so students learn to understand, not just memorise.</p>
            <Link className="btn btn-light" style={{ marginTop: 20 }} to="/about">About the academy</Link>
          </div>
        </div>
      </section>

      <Cta title="Every great journey begins with curiosity." primary={['Enquire now', '/contact']} secondary={['Explore programs', '/programs']} />
    </>
  );
}

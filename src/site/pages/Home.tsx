import { Link } from 'react-router-dom';
import { Art, Cta, FlowSteps, Monogram, ProgramCards, SecHead } from '../ui';

const FLOW: [string, string][] = [
  ['Understand needs', 'A conversation about the learner.'],
  ['Set objectives', 'Clear goals for the term.'],
  ['Choose a program', 'Batch, 1:1 or exam prep.'],
  ['Live sessions', 'Small, interactive, online.'],
  ['Assess progress', 'Practice and monthly tests.'],
  ['Feedback', 'Reports and guidance for parents.'],
];

const CREDS: [string, string][] = [
  ['Postgraduate', 'in Biochemistry'],
  ['8+ years', 'teaching Maths and Science'],
  ['Grade 4–12', '1:1 support up to university'],
  ['Live online', 'India and international'],
];

export default function Home() {
  return (
    <>
      <section className="wrap hero3 float-ok">
        <div>
          <p className="eyebrow">Online Maths &amp; Science tutoring</p>
          <h1 className="h1">Building <em>thinkers,</em> not just learners.</h1>
          <p className="lead">Live classes with Maria Shaikh that teach the why behind every concept, from Grade 4 to Std 12.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 26 }}>
            <Link className="btn btn-dark" to="/contact">Book a conversation</Link>
            <a className="btn btn-light" href="#programs">See programs</a>
          </div>
          <div className="trust"><span>Small batches</span><span>Monthly progress tests</span><span>Reports for parents</span></div>
        </div>
        <Art image="home-hero" className="tile" bg="linear-gradient(160deg,#EFE8DA,#E4EDE6)" style={{ height: 'clamp(280px,34vw,460px)' }} objects={[
          { name: 'books', style: { left: '12%', bottom: '12%', width: '26%' } },
          { name: 'flask', style: { left: '46%', top: '14%', width: '18%' }, r: 8 },
          { name: 'globe', style: { right: '8%', bottom: '14%', width: '22%' } },
          { name: 'atom', style: { left: '14%', top: '12%', width: '18%' } },
          { name: 'pencil', style: { right: '14%', top: '10%', width: '12%' }, r: -24 },
        ]} />
      </section>

      <section className="wrap" style={{ paddingTop: 'clamp(32px,4.4vw,56px)' }}>
        <div className="creds">
          {CREDS.map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}
        </div>
      </section>

      <section className="wrap sec">
        <p className="quote">Memorising isn't understanding. We teach the <em>why</em> behind every concept.</p>
      </section>

      <section id="about" className="wrap sec">
        <div className="split" style={{ alignItems: 'center' }}>
          <Monogram initials="MS" height="clamp(280px,32vw,400px)" />
          <div>
            <p className="eyebrow">Meet your tutor</p>
            <h2 className="h2" style={{ fontSize: 'clamp(34px,4.4vw,56px)' }}>Maria Shaikh</h2>
            <p className="lead" style={{ marginTop: 14 }}>A postgraduate in Biochemistry with more than eight years of teaching Maths and Science. Maria founded STEMbridge so students learn to understand, not just memorise.</p>
            <Link className="btn btn-light" style={{ marginTop: 22 }} to="/about">About the academy</Link>
          </div>
        </div>
      </section>

      <section id="programs" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <SecHead eyebrow="Programs" title="Choose the right program" />
        <ProgramCards />
      </section>

      <section className="wrap sec">
        <div className="band soft">
          <div className="sec-head"><h2 className="h2">How learning works</h2></div>
          <FlowSteps items={FLOW} />
        </div>
      </section>

      <Cta title="Every great journey begins with curiosity." primary={['Book a conversation', '/contact']} secondary={['See programs', '/programs']} />
    </>
  );
}

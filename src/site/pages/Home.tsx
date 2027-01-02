import { hasImage, imageUrl } from '../images';
import { Link } from 'react-router-dom';
import { Cta, Doodles, FlowSteps, NOTES, Obj, ProgramCards, SecHead } from '../ui';
import type { ObjectName } from '../objects';
import Testimonials from '../Testimonials';

const FLOW: [string, string][] = [
  ['Enquire', 'Tell us about the learner.'],
  ['Plan', 'We suggest the right program or build a 1:1 plan.'],
  ['Live classes', 'Small, interactive, online.'],
  ['Tests and reports', 'Monthly tests and progress reports for parents.'],
];
const SUBJECTS: [string, ObjectName, string][] = [['Biology', 'dna', 'subject-biology'], ['Chemistry', 'flask', 'subject-chemistry'], ['Physics', 'atom', 'subject-physics'], ['Mathematics', 'pi', 'subject-maths']];


export default function Home() {
  return (
    <>
      <section className="wrap nb-top nb-home">
        <Doodles />
        <div className="nb-hero">
          <div className="nb-copy">
            <p className="eyebrow">Live online · Grade 4 to Std 12</p>
            <h1 className="h1">Building <span className="mark">thinkers</span>, not just <span className="scribble">learners</span>.</h1>
            <p className="lead">Live online Maths and Science that teaches the <b className="ink-blue">why</b> behind every concept.</p>
            <div className="actions">
              <a className="btn btn-dark" href="#programs">Explore programs</a>
              <Link className="btn btn-light" to="/contact">Enquire now</Link>
            </div>
            <p className="hand nb-note" aria-hidden="true">ask why! ↘</p>
          </div>
          <div className="nb-board" aria-label="Subjects: Biology, Chemistry, Physics and Mathematics">
            {SUBJECTS.map(([t, o, img], i) => (
              <div key={t} className={`stick s${i}${hasImage(img) ? ' polaroid' : ''}`} style={{ background: hasImage(img) ? '#fff' : NOTES[i] }}>
                <span className="tape" aria-hidden="true" />
                {hasImage(img)
                  ? <img className="stick-photo" src={imageUrl(img)} alt="" loading="eager" decoding="async" />
                  : <span className="stick-obj" aria-hidden="true"><Obj name={o} style={{ inset: 0, width: '100%' }} delay={i * 0.4} /></span>}
                <span className="hand">{t}</span>
              </div>
            ))}
            <span className="hand nb-formula" aria-hidden="true">E = mc²</span>
          </div>
        </div>
        <div className="nb-strip">
          <span><b data-count="">9+</b> years teaching</span>
          <span>Small live batches</span>
          <span>One-on-one classes</span>
          <span>Monthly tests and reports</span>
          <span>Students worldwide</span>
        </div>
      </section>

      <section id="programs" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <SecHead eyebrow="Programs" title="One academy, Grade 4 to university" />
        <ProgramCards />
      </section>

      <section className="wrap sec">
        <div className="band on-dark">
          <div className="sec-head"><h2 className="h2">How it works</h2></div>
          <FlowSteps items={FLOW} dark />
        </div>
      </section>

      <section id="about" className="wrap sec">
        <div className="split" style={{ alignItems: 'end' }}>
          <div>
            <p className="eyebrow">A little about me</p>
            <h2 className="h2" style={{ fontSize: 'clamp(34px,4.4vw,58px)' }}>Hi, I'm Maria!</h2>
            <div className="pills" style={{ margin: '16px 0 18px' }}>
              <span className="pill">Founder, STEMbridge with Maria</span>
              <span className="pill">Postgraduate in Biochemistry</span>
              <span className="pill">Maths &amp; Science, Grade 4 → University</span>
            </div>
          </div>
          <div>
            <div className="stats" style={{ margin: '0 0 18px' }}>
              <div><b>9+</b><span>Years teaching</span></div>
              <div><b>PG</b><span>Biochemistry</span></div>
            </div>
            <p className="lead">“Are we really teaching children to understand, or are we just teaching them to keep up?” That question led me to start STEMbridge.</p>
            <Link className="btn btn-light" style={{ marginTop: 20 }} to="/about#founder">Read my story</Link>
          </div>
        </div>
      </section>

      <Testimonials />

      <Cta title="Every great journey begins with curiosity." primary={['Enquire now', '/contact']} secondary={['Explore programs', '/programs']} />
    </>
  );
}

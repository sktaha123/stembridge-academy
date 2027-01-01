import { Link } from 'react-router-dom';
import { Crumb, ProgramCards } from '../ui';

export default function Programs() {
  return (
    <>
      <section className="wrap">
        <Crumb items={[['Home', '/'], ['Programs']]} />
        <div className="sec-head" style={{ paddingTop: 'clamp(20px,3vw,36px)' }}>
          <h1 className="h1">Programs</h1>
          <p className="body">All live and online, for learners in India and abroad.</p>
        </div>
        <ProgramCards />
      </section>

      <section id="homeschool" className="wrap sec" style={{ scrollMarginTop: 80 }}>
        <div className="split" style={{ alignItems: 'center' }}>
          <div>
            <p className="eyebrow">Homeschooling</p>
            <h2 className="h2">Learning at home?</h2>
          </div>
          <div>
            <p className="body">Homeschooled and independent learners can join Foundation or Advanced batches, or learn one-on-one at their own pace. Tell us the learner's age, level and curriculum, and we'll suggest where to start.</p>
            <Link className="btn btn-light" style={{ marginTop: 16 }} to="/contact">Ask about homeschooling</Link>
          </div>
        </div>
      </section>

    </>
  );
}

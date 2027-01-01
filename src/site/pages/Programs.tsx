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


    </>
  );
}

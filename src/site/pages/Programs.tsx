import { Crumb, ProgramCards } from '../ui';

const COMPARE: [string, string, string, string, string][] = [
  ['Who', 'Grades 4–7', 'Std 8–12', 'Grade 4 → University', 'NEET-UG aspirants'],
  ['Subjects', 'Science, Maths', 'Bio, Chem, Physics, Maths', 'You choose', 'Bio, Chem'],
  ['Format', 'Small live batch', 'Small live batch', 'One-on-one', 'Small live group'],
  ['Length', '5 months', '5 months', 'Your plan', 'Per batch'],
  ['Classes', '3 × 60 min / week / subject', '3 × 60 min / week / subject', 'Agreed together', 'Per batch'],
];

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

      <section className="wrap sec">
        <h2 className="h2" style={{ marginBottom: 16 }}>Compare</h2>
        <div className="panel scroll-x" style={{ padding: '6px clamp(12px,2.4vw,24px)' }}>
          <table className="tbl" style={{ minWidth: 720 }}>
            <thead><tr><th></th><th>Foundation</th><th>Advanced</th><th>Personalized 1:1</th><th>Competitive Exams</th></tr></thead>
            <tbody>{COMPARE.map(([k, ...v]) => <tr key={k}><th scope="row" style={{ width: 'auto' }}>{k}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="small" style={{ marginTop: 10 }}>Academic Counselling is by appointment.</p>
      </section>

    </>
  );
}

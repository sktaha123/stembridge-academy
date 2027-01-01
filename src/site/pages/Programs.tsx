import { Link } from 'react-router-dom';
import { PROGRAMS } from '../content';
import { Cta, Crumb, Obj } from '../ui';
import type { ObjectName } from '../objects';

const ART: Record<string, [ObjectName, string, number, number?][]> = {
  foundation: [['pencil', '14%', 30, -20], ['books', '40%', 60], ['globe', '66%', 24]],
  advanced: [['dna', '12%', 30], ['flask', '42%', 50, 8], ['atom', '68%', 26]],
  personalized: [['molecule', '12%', 34], ['bulb', '42%', 40], ['pi', '70%', 60, 8]],
  'competitive-exams': [['dna', '14%', 40], ['flask', '44%', 30, -6], ['cap', '68%', 60]],
  'academic-counselling': [['bulb', '24%', 40], ['books', '54%', 56]],
};

const COMPARE: [string, string, string, string, string][] = [
  ['Who', 'Grades 4–7', 'Standards 8–12', 'Grade 4 to university', 'NEET-UG aspirants'],
  ['Subjects', 'Science and Maths', 'Biology, Chemistry, Physics, Maths', 'Chosen by the learner', 'Biology and Chemistry'],
  ['Format', 'Live online, small batches', 'Live online, small batches', 'Live online, one-on-one', 'Live online, small groups'],
  ['Duration', '5 months', '5 months', 'Individually determined', 'Announced with each batch'],
  ['Classes', '3 a week per subject, 60 min', '3 a week per subject, 60 min', 'Mutually agreed', 'Announced with each batch'],
  ['Fees', '[To be announced]', '[To be announced]', 'Individually quoted', '[To be announced]'],
];

export default function Programs() {
  return (
    <>
      <section className="wrap">
        <Crumb items={[['Home', '/'], ['Programs']]} />
        <div style={{ paddingTop: 40, maxWidth: 820 }}>
          <p className="eyebrow">Our programs</p>
          <h1 className="h1">Programs built around understanding</h1>
          <p className="lead" style={{ marginTop: 24 }}>Structured batch programs, one-on-one learning, competitive exam preparation and academic guidance. All live and online, for learners in India and around the world.</p>
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 56 }}>
        <div className="grid" style={{ ['--min' as string]: '340px', gap: 18 }}>
          {PROGRAMS.map((p) => {
            const dark = p.slug === 'personalized';
            return (
              <Link key={p.slug} to={`/programs/${p.slug}`} className="lift" style={{ textDecoration: 'none', borderRadius: 30, background: dark ? '#18191B' : '#fff', color: dark ? '#fff' : '#111214', padding: 12, display: 'flex', flexDirection: 'column' }}>
                <div aria-hidden="true" style={{ position: 'relative', height: 220, borderRadius: 22, overflow: 'hidden', background: p.bg }}>
                  {ART[p.slug].map(([n, left, top, r], i) => <Obj key={i} name={n} style={{ left, top, width: 96 }} r={r} delay={i * 0.5} />)}
                  <span style={{ position: 'absolute', left: 16, top: 16, fontSize: 12, fontWeight: 500, background: dark ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.75)', borderRadius: 999, padding: '6px 12px' }}>{p.tag}</span>
                </div>
                <div style={{ padding: '20px 14px 14px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h2 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 600, letterSpacing: '-0.03em' }}>{p.name}</h2>
                  <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: 1.6, color: dark ? '#C7C8CC' : '#3B3D42' }}>{p.short}</p>
                  <p style={{ margin: 'auto 0 0', fontSize: 13, color: dark ? '#A3A5AB' : '#6B6E74', display: 'flex', justifyContent: 'space-between', gap: 12 }}>{p.meta}<span style={{ fontWeight: 600, color: dark ? '#fff' : '#111214' }}>Learn more →</span></p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="h2" style={{ marginBottom: 28 }}>Compare at a glance</h2>
        <div className="card scroll-x" style={{ padding: '8px 20px' }}>
          <table className="tbl" style={{ minWidth: 760 }}>
            <thead>
              <tr><th></th><th>Foundation</th><th>Advanced</th><th>Personalized 1:1</th><th>Competitive Exams</th></tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, ...v]) => (
                <tr key={k}><th scope="row" style={{ textTransform: 'none', letterSpacing: 0, fontSize: 13, color: '#111214' }}>{k}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="body" style={{ marginTop: 14, fontSize: 13 }}>Academic Counselling is by appointment; details will be published soon.</p>
      </section>

      <Cta title="Not sure which fits?" text="Tell us about the learner and we'll suggest the right start." primary={['Talk to us', '/contact']} secondary={['Ask on WhatsApp', 'https://wa.me/918169872466']} />
    </>
  );
}

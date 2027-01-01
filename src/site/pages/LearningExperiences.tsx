import { Art, Cta, PageHero, SecHead } from '../ui';

const RESOURCES = ['Conceptual worksheets', 'Maths problem-solving exercises', 'Science learning materials', 'Practice assessments', 'Visual explanations', 'Customized learning resources'];

export default function LearningExperiences() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Learning experiences']]}
        eyebrow="Student learning experiences"
        title={<>Inside our<br />classes</>}
        lead="A look at how STEMbridge classes work: real lesson moments, learning resources and the progress students make. Class material is shared here only with permission."
        art={<Art bg="linear-gradient(160deg,#F3D7C6,#E9C7D9 45%,#CFC6F2)" objects={[
          { name: 'flask', style: { left: '14%', top: '14%', width: 110 } },
          { name: 'molecule', style: { right: '14%', top: '12%', width: 120 } },
          { name: 'books', style: { left: '30%', bottom: '10%', width: 160 } },
        ]} />}
      />

      <section className="wrap sec">
        <SecHead title="Class moments" text="Screenshots, short recordings and lesson examples will appear here once the academy shares them." />
        <div className="grid" style={{ ['--min' as string]: '300px' }}>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ height: 220, borderRadius: 28, border: '1px dashed #BFC1BC', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B6E74', fontSize: 14 }}>[Class photo or clip {n}]</div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <SecHead title="Learning resources" text="Examples of the material students work with." />
        <div className="pills">{RESOURCES.map((r) => <span key={r} className="pill" style={{ fontSize: 15, padding: '12px 20px' }}>{r}</span>)}</div>
      </section>

      <section className="wrap sec">
        <SecHead title="Parents & students" />
        <div className="grid" style={{ ['--min' as string]: '300px' }}>
          {[['[Parent testimonial, provided by the academy]', 'sp', '[Name, relation]'], ['[Student experience, provided by the academy]', 'so', '[Name, grade]'], ['[Progress story, provided by the academy]', 'sb', '[Name, relation]']].map(([t, c, n]) => (
            <div key={t} className="card" style={{ minHeight: 180, display: 'flex', flexDirection: 'column', gap: 22 }}>
              <p className="body" style={{ color: '#6B6E74', fontSize: 15 }}>{t}</p>
              <span style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: '#6B6E74' }}><span className={c} style={{ width: 36, height: 36 }} />{n}</span>
            </div>
          ))}
        </div>
      </section>

      <Cta title="Want your child in the next batch?" primary={['Explore programs', '/programs']} secondary={['Enquire now', '/contact']} />
    </>
  );
}

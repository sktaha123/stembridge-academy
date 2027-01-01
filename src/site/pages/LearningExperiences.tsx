import { Art, Cta, PageHero } from '../ui';

const RESOURCES = ['Concept worksheets', 'Maths problem sets', 'Science notes', 'Practice tests', 'Visual explanations', 'Custom 1:1 material'];

export default function LearningExperiences() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Learning experiences']]}
        eyebrow="Inside our classes"
        title={<>Learning<br />experiences</>}
        lead="Class moments, materials and student stories will be shared here, with permission."
        art={<Art image="learning-experiences" bg="linear-gradient(160deg,#EEE9DF,#E6E1D7 45%,#DCE2EC)" objects={[
          { name: 'flask', style: { left: '12%', top: '12%', width: '20%' } },
          { name: 'molecule', style: { right: '12%', top: '10%', width: '22%' } },
          { name: 'books', style: { left: '32%', bottom: '8%', width: '32%' } },
        ]} />}
      />
      <section className="wrap sec">
        <p className="eyebrow">What students work with</p>
        <div className="pills">{RESOURCES.map((r) => <span key={r} className="pill" style={{ fontSize: 14, padding: '10px 16px' }}>{r}</span>)}</div>
      </section>
      <Cta title="Join the next batch." primary={['Explore programs', '/programs']} secondary={['Enquire now', '/contact']} />
    </>
  );
}

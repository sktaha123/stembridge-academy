import { Link } from 'react-router-dom';
import EnquiryForm from '../EnquiryForm';
import { PROGRAMS } from '../content';
import { Art, PageHero, SecHead } from '../ui';

export default function Homeschooling() {
  const picks = PROGRAMS.filter((p) => ['foundation', 'advanced', 'personalized'].includes(p.slug));
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Homeschooling']]}
        eyebrow="Homeschooling & independent learners"
        title={<>STEM learning<br />for homeschoolers</>}
        lead="Structured, live online Mathematics and Science for homeschooled students, and for learners who want an alternative or supplementary STEM experience."
        actions={<a className="btn btn-dark" href="#enquire">Send a homeschool enquiry</a>}
        art={<Art bg="linear-gradient(150deg,#DCE8E1,#E6E1FB)" objects={[
          { name: 'globe', style: { left: '12%', top: '12%', width: 130 } },
          { name: 'books', style: { right: '10%', top: '24%', width: 140 } },
          { name: 'pencil', style: { left: '22%', bottom: '12%', width: 110 }, r: -18 },
          { name: 'atom', style: { right: '22%', bottom: '10%', width: 100 } },
        ]} />}
      />

      <section className="wrap sec">
        <div className="grid" style={{ ['--min' as string]: '340px' }}>
          <div className="card" style={{ borderRadius: 32, padding: 40 }}>
            <h2 className="h3" style={{ fontSize: 26 }}>Beyond grade-level boundaries</h2>
            <p className="body" style={{ fontSize: 15 }}>Students can build concepts according to their understanding and interests, rather than being restricted to their current grade.</p>
          </div>
          <div className="card-dark" style={{ borderRadius: 32, padding: 40 }}>
            <h2 className="h3" style={{ fontSize: 26 }}>Flexible learning</h2>
            <ul className="body" style={{ paddingLeft: 18, display: 'grid', gap: 6, margin: 0 }}>
              <li>Online live sessions</li>
              <li>Structured learning programs</li>
              <li>Individualized learning opportunities</li>
              <li>Conceptual understanding</li>
              <li>Regular assessments where applicable</li>
              <li>Flexible scheduling, subject to availability</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Available programs" title="Choose the right starting point" text="The most appropriate option depends on the learner's goals and academic requirements. We are happy to advise." />
        <div className="grid" style={{ ['--min' as string]: '300px' }}>
          {picks.map((p) => (
            <Link key={p.slug} to={`/programs/${p.slug}`} className="card lift" style={{ textDecoration: 'none' }}>
              <p className="eyebrow" style={{ marginBottom: 8 }}>{p.audience}</p>
              <h3 className="h3" style={{ fontSize: 22 }}>{p.name}</h3>
              <p className="body">{p.short}</p>
              <p style={{ margin: '16px 0 0', fontSize: 13, fontWeight: 600 }}>Learn more →</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="enquire" className="wrap sec">
        <div className="card" style={{ borderRadius: 36, padding: 'clamp(24px,5vw,56px)' }}>
          <p className="eyebrow">Homeschooler enquiry</p>
          <h2 className="h2" style={{ marginBottom: 32 }}>Tell us about your learner.</h2>
          <EnquiryForm
            kind="homeschool"
            program="Homeschooling support"
            groups={[
              { legend: 'Learner', fields: [
                { name: 'age', label: "Student's age", type: 'number', required: true },
                { name: 'level', label: 'Current academic level', required: true },
                { name: 'curriculum', label: 'Homeschooling approach or curriculum, if applicable', full: true },
                { name: 'subjects', label: 'Subjects of interest', required: true },
                { name: 'schedule', label: 'Preferred schedule' },
                { name: 'message', label: 'Learning objectives', type: 'textarea' },
              ] },
              { legend: 'Parent contact', fields: [
                { name: 'name', label: 'Parent name', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'phone', label: 'WhatsApp number', type: 'tel' },
                { name: 'country', label: 'Country' },
              ] },
            ]}
            success={<>Thank you. We will review your learner's details and contact you to suggest the best option.</>}
          />
        </div>
      </section>
    </>
  );
}

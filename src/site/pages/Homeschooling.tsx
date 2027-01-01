import EnquiryForm from '../EnquiryForm';
import { Art, PageHero, ProgramCards, SecHead } from '../ui';

export default function Homeschooling() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Homeschooling']]}
        eyebrow="Homeschool & independent learners"
        title={<>STEM for<br />homeschoolers</>}
        lead="Structured live Maths and Science, paced to the learner rather than their grade."
        actions={[['Send an enquiry', '#enquire']]}
        art={<Art image="homeschooling" bg="linear-gradient(150deg,#E4E9EC,#E2E8F6)" objects={[
          { name: 'globe', style: { left: '10%', top: '12%', width: '24%' } },
          { name: 'books', style: { right: '8%', top: '22%', width: '28%' } },
          { name: 'pencil', style: { left: '22%', bottom: '10%', width: '20%' }, r: -18 },
          { name: 'atom', style: { right: '22%', bottom: '8%', width: '18%' } },
        ]} />}
        stats={[['Live', 'Online sessions'], ['Any grade', 'Beyond grade limits'], ['3', 'Program options'], ['Flexible', 'Scheduling']]}
      />
      <section className="wrap sec">
        <SecHead title="Choose a starting point" text="The right option depends on the learner's goals. We're happy to advise." />
        <ProgramCards only={['foundation', 'advanced', 'personalized']} />
      </section>
      <section id="enquire" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <div className="panel">
          <h2 className="h2" style={{ fontSize: 'clamp(24px,2.6vw,32px)', marginBottom: 20 }}>Tell us about your learner</h2>
          <EnquiryForm
            kind="homeschool"
            program="Homeschooling support"
            groups={[{ fields: [
              { name: 'age', label: "Student's age", type: 'number', required: true },
              { name: 'level', label: 'Academic level', required: true },
              { name: 'subjects', label: 'Subjects of interest', required: true },
              { name: 'curriculum', label: 'Curriculum or approach' },
              { name: 'schedule', label: 'Preferred schedule' },
              { name: 'name', label: 'Parent name', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'WhatsApp', type: 'tel' },
              { name: 'message', label: 'Learning goals', type: 'textarea' },
            ] }]}
            success={<>Thank you. We'll review the details and suggest the best option.</>}
          />
        </div>
      </section>
    </>
  );
}

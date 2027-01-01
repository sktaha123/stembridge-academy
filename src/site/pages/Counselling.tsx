import EnquiryForm from '../EnquiryForm';
import { Art, PageHero } from '../ui';

export default function Counselling() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Academic Counselling']]}
        eyebrow="Students & parents · By appointment"
        title={<>Academic<br />Counselling</>}
        lead="Academic guidance for students and parents. Full details are coming soon; you can request a conversation now."
        actions={[['Request a conversation', '#enquire']]}
        art={<Art image="program-academic-counselling" bg="linear-gradient(150deg,#ECE7E3,#E4C6DA)" objects={[
          { name: 'bulb', style: { left: '12%', top: '12%', width: '22%' } },
          { name: 'books', style: { right: '10%', top: '26%', width: '28%' } },
          { name: 'cap', style: { left: '30%', bottom: '10%', width: '24%' }, r: -6 },
        ]} />}
      />
      <section id="enquire" className="wrap sec split" style={{ scrollMarginTop: 16 }}>
        <p className="note">Academic counselling is about learning and study. It is not clinical, psychological or career counselling.</p>
        <div className="panel">
          <h2 className="h2" style={{ fontSize: 'clamp(24px,2.6vw,32px)', marginBottom: 20 }}>Request a conversation</h2>
          <EnquiryForm
            kind="counselling"
            program="Academic Counselling"
            groups={[{ fields: [
              { name: 'name', label: 'Your name', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'WhatsApp', type: 'tel' },
              { name: 'level', label: "Student's grade" },
              { name: 'message', label: 'What would you like guidance on?', type: 'textarea', required: true },
            ] }]}
            submitLabel="Send request"
            success={<>Thank you. We'll reply by email to arrange a time.</>}
          />
        </div>
      </section>
    </>
  );
}

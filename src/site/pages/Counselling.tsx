import EnquiryForm from '../EnquiryForm';
import { Art, PageHero } from '../ui';

export default function Counselling() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Academic Counselling']]}
        eyebrow="Students and parents · By appointment"
        title={<>Academic<br />Counselling</>}
        lead="Academic guidance for students and parents. Full programme details are being finalised and will appear here soon. In the meantime, you can request a conversation with the academy."
        actions={<a className="btn btn-dark" href="#enquire">Request a conversation</a>}
        art={<Art bg="linear-gradient(150deg,#F5E6F0,#E4C6DA)" objects={[
          { name: 'bulb', style: { left: '14%', top: '14%', width: 120 } },
          { name: 'books', style: { right: '12%', top: '30%', width: 150 } },
          { name: 'cap', style: { left: '30%', bottom: '12%', width: 130 }, r: -6 },
        ]} />}
      />

      <section className="wrap sec">
        <p className="note" style={{ maxWidth: 760 }}>
          Academic counselling at STEMbridge is about learning and study: it is not clinical, psychological or career counselling. The full list of sessions, the process and fees will be published from the academy's Academic Counselling brochure.
        </p>
      </section>

      <section id="enquire" className="wrap sec">
        <div className="card" style={{ borderRadius: 36, padding: 'clamp(24px,5vw,56px)' }}>
          <p className="eyebrow">Request a conversation</p>
          <h2 className="h2" style={{ marginBottom: 12 }}>Tell us what you would like guidance on.</h2>
          <p className="body" style={{ marginBottom: 32, maxWidth: 560 }}>We will reply by email to arrange a time.</p>
          <EnquiryForm
            kind="counselling"
            program="Academic Counselling"
            groups={[{ fields: [
              { name: 'name', label: 'Parent or student name', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'WhatsApp number', type: 'tel' },
              { name: 'country', label: 'Country' },
              { name: 'level', label: "Student's grade or academic level" },
              { name: 'message', label: 'What would you like guidance on?', type: 'textarea', required: true },
            ] }]}
            submitLabel="Send request"
            success={<>Thank you. We have your request and will reply by email to arrange a time.</>}
          />
        </div>
      </section>
    </>
  );
}

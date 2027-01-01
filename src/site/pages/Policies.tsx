import { Crumb } from '../ui';

const SECTIONS = [
  { id: 'privacy', title: 'Privacy policy', text: 'What we collect: the details you give us in enquiry and registration forms (name, email, phone number, location, and information about the learner). How we use it: to reply to you, to run classes and to send updates about your enrollment. We do not sell your information. [Full privacy policy to be provided by the academy.]' },
  { id: 'terms', title: 'Terms and conditions', text: '[Terms and conditions to be provided by the academy.]' },
  { id: 'enrollment-payment', title: 'Enrollment and payment policy', text: '[Enrollment, payment, cancellation and refund policy to be provided by the academy.]' },
];

export default function Policies() {
  return (
    <>
      <section className="wrap">
        <Crumb items={[['Home', '/'], ['Policies']]} />
        <h1 className="h1" style={{ paddingTop: 'clamp(20px,3vw,36px)' }}>Policies</h1>
      </section>
      <section className="wrap" style={{ paddingTop: 24, display: 'grid', maxWidth: 900, marginLeft: 0 }}>
        {SECTIONS.map((s) => (
          <article key={s.id} id={s.id} style={{ scrollMarginTop: 24, borderTop: '1px solid #D9DAD7', padding: '18px 0' }}>
            <h2 className="h3" style={{ fontSize: 18, marginBottom: 6 }}>{s.title}</h2>
            <p className="body" style={{ fontSize: 15 }}>{s.text}</p>
          </article>
        ))}
      </section>
    </>
  );
}

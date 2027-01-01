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
        <div style={{ paddingTop: 40, maxWidth: 760 }}>
          <p className="eyebrow">Policies & important information</p>
          <h1 className="h1" style={{ fontSize: 'clamp(40px,5vw,72px)' }}>Policies</h1>
        </div>
      </section>
      <section className="wrap sec" style={{ paddingTop: 48, paddingBottom: 80, display: 'grid', gap: 16, maxWidth: 900, marginLeft: 'auto', marginRight: 'auto' }}>
        {SECTIONS.map((s) => (
          <article key={s.id} id={s.id} className="card" style={{ scrollMarginTop: 24 }}>
            <h2 className="h3" style={{ fontSize: 24 }}>{s.title}</h2>
            <p className="body" style={{ fontSize: 15 }}>{s.text}</p>
          </article>
        ))}
      </section>
    </>
  );
}

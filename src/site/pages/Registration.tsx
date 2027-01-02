import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import EnquiryForm from '../EnquiryForm';
import { Crumb, Obj } from '../ui';
import { PROGRAM_OPTIONS } from '../content';

const SLUG: Record<string, string> = {
  foundation: PROGRAM_OPTIONS[0], advanced: PROGRAM_OPTIONS[1], personalized: PROGRAM_OPTIONS[2], 'competitive-exams': PROGRAM_OPTIONS[3], 'academic-counselling': PROGRAM_OPTIONS[4],
};
/** Programs whose fee is agreed after a short chat: direct registration uses the program's booking form. */
const BOOKED = new Set(['personalized', 'academic-counselling']);

/** Registration: choose between submitting interest (no payment) and registering directly (existing checkout). */
export default function Registration() {
  const [params] = useSearchParams();
  const slug = params.get('program') ?? '';
  const program = SLUG[slug] ?? '';
  const booked = BOOKED.has(slug);
  const direct = booked ? `/programs/${slug}#enquire` : slug ? `/checkout?program=${encodeURIComponent(slug)}` : '/checkout';
  const [showForm, setShowForm] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  function openForm() {
    setShowForm(true);
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  return (
    <section className="wrap">
      <Crumb items={[['Home', '/'], ['Registration']]} />
      <div style={{ paddingTop: 'clamp(20px,3vw,36px)', maxWidth: 720 }}>
        <p className="eyebrow">Registration</p>
        <h1 className="h1">How would you like to begin?</h1>
        <p className="lead" style={{ marginTop: 14 }}>Choose one of the two options below.</p>
      </div>

      <div className="reg-choice">
        <div className="reg-opt reg-opt-interest">
          <span className="reg-num">1</span>
          <h2 className="h2">Submit Your Interest</h2>
          <p className="body">Interested in joining STEMbridge Academy? Submit your interest to check seat availability and upcoming batch commencement dates.</p>
          <p className="body">Our team will get in touch with you to discuss the program timeline, suitable batch commencement dates, class scheduling and the next steps for enrolment.</p>
          <p className="reg-note">No payment at this step.</p>
          <button type="button" className="btn btn-light reg-btn" onClick={openForm} aria-expanded={showForm}>Submit your interest</button>
        </div>

        <div className="reg-opt reg-opt-direct">
          <Obj name="pencil" style={{ right: -8, top: -22, width: 62 }} r={-20} />
          <span className="reg-num">2</span>
          <h2 className="h2">Register Directly</h2>
          <p className="body">Already decided to join STEMbridge Academy? Proceed with direct registration, select your preferred program and subjects, review the fee structure and complete your payment to secure your enrolment.</p>
          <p className="reg-note">{booked ? 'Fees are confirmed with you before the first session.' : 'Secure online payment.'}</p>
          <Link to={direct} className="btn btn-dark reg-btn">Register directly</Link>
        </div>
      </div>

      {showForm && (
        <div ref={formRef} className="panel reg-form">
          <h2 className="h2" style={{ fontSize: 'clamp(22px,2.4vw,28px)', marginBottom: 18 }}>Submit your interest</h2>
          <EnquiryForm
            key={program}
            kind="interest"
            defaults={program ? { program } : {}}
            submitLabel="Submit your interest"
            groups={[{ fields: [
              { name: 'name', label: 'Parent / Student name', required: true },
              { name: 'email', label: 'Email address', type: 'email', required: true },
              { name: 'phone', label: 'WhatsApp number', type: 'tel', required: true },
              { name: 'country', label: 'Country', required: true },
              { name: 'grade', label: "Student's grade", required: true, placeholder: 'e.g. Grade 6, Std 10' },
              { name: 'program', label: 'Program of interest', type: 'select', options: PROGRAM_OPTIONS, required: true },
              { name: 'subjects', label: 'Subject selection', type: 'checks', options: ['Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology'], full: true, required: true },
              { name: 'message', label: 'Additional questions', type: 'textarea', required: true },
            ] }]}
            success={<>Thank you for your interest in STEMbridge Academy! Our team will contact you shortly to discuss availability, batch commencement and scheduling.</>}
          />
        </div>
      )}
    </section>
  );
}

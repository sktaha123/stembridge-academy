import { useSearchParams } from 'react-router-dom';
import EnquiryForm from '../EnquiryForm';
import { PROGRAM_OPTIONS } from '../content';
import { Crumb, Obj, Steps } from '../ui';
import { THREADS, WHATSAPP } from '../SiteLayout';

const SLUG_TO_OPTION: Record<string, string> = {
  foundation: PROGRAM_OPTIONS[0],
  advanced: PROGRAM_OPTIONS[1],
  personalized: PROGRAM_OPTIONS[2],
  'competitive-exams': PROGRAM_OPTIONS[3],
  'academic-counselling': PROGRAM_OPTIONS[4],
};

const PROCESS: [string, string][] = [
  ['Submit an enquiry', 'Use the form, the Message us button or WhatsApp.'],
  ['Hear back from us', 'We reply by email or WhatsApp.'],
  ['Discuss suitability', 'We talk through the learner’s needs and the right program.'],
  ['Receive details and fees', 'You get the program details and fee information.'],
  ['Complete enrollment', 'Confirm the seat and complete registration.'],
  ['Begin learning', 'Join the first live class.'],
];

export default function Contact() {
  const [params] = useSearchParams();
  const program = SLUG_TO_OPTION[params.get('program') ?? ''] ?? '';

  return (
    <>
      <section className="wrap">
        <Crumb items={[['Home', '/'], ['Contact & enrollment']]} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, paddingTop: 40, alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 360px' }}>
            <p className="eyebrow">Contact & enrollment</p>
            <h1 className="h1" style={{ fontSize: 'clamp(44px,5.6vw,80px)' }}>Let's find the right start.</h1>
            <p className="lead" style={{ marginTop: 24 }}>Questions about a program, fees or enrollment? Send an enquiry and Maria will get back to you.</p>
            <div style={{ display: 'grid', gap: 12, marginTop: 32 }}>
              <a className="card lift" href={WHATSAPP} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'flex', gap: 16, alignItems: 'center', padding: 20 }}>
                <span className="so" style={{ width: 44, height: 44, flex: '0 0 auto' }} aria-hidden="true" />
                <span><strong style={{ display: 'block', fontWeight: 600 }}>WhatsApp</strong><span className="body">+91 81698 72466</span></span>
              </a>
              <a className="card lift" href={THREADS} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'flex', gap: 16, alignItems: 'center', padding: 20 }}>
                <span className="sp" style={{ width: 44, height: 44, flex: '0 0 auto' }} aria-hidden="true" />
                <span><strong style={{ display: 'block', fontWeight: 600 }}>Threads</strong><span className="body">@bridgingstemwith_maria</span></span>
              </a>
              <div className="card" style={{ display: 'flex', gap: 16, alignItems: 'center', padding: 20 }}>
                <span className="sb" style={{ width: 44, height: 44, flex: '0 0 auto' }} aria-hidden="true" />
                <span><strong style={{ display: 'block', fontWeight: 600 }}>Email</strong><span className="body">[Academy email address]</span></span>
              </div>
            </div>
          </div>
          <div className="card" style={{ flex: '1.3 1 460px', borderRadius: 36, padding: 'clamp(24px,4vw,44px)', position: 'relative' }}>
            <Obj name="pencil" style={{ right: -14, top: -30, width: 90 }} r={-20} />
            <h2 className="h3" style={{ fontSize: 26, marginBottom: 24 }}>Program enquiry</h2>
            <EnquiryForm
              key={program}
              kind="contact"
              defaults={program ? { program } : {}}
              groups={[{ fields: [
                { name: 'name', label: 'Parent or student name', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'country', label: 'Country', required: true },
                { name: 'phone', label: 'WhatsApp number', type: 'tel', required: true },
                { name: 'age_level', label: "Student's age and academic level", required: true },
                { name: 'program', label: 'Program of interest', type: 'select', options: PROGRAM_OPTIONS, required: true },
                { name: 'message', label: 'Message or specific requirements', type: 'textarea' },
              ] }]}
              success={<>Thank you. Your enquiry has reached the academy. We will reply to your email or WhatsApp soon.</>}
            />
          </div>
        </div>
      </section>

      <section className="wrap sec" style={{ paddingBottom: 80 }}>
        <h2 className="h2" style={{ marginBottom: 32 }}>How enrollment works</h2>
        <Steps items={PROCESS} min={180} />
      </section>
    </>
  );
}

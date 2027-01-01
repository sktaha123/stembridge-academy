import { useSearchParams } from 'react-router-dom';
import EnquiryForm from '../EnquiryForm';
import { PROGRAM_OPTIONS } from '../content';
import { Crumb, Obj } from '../ui';
import { THREADS } from '../SiteLayout';
import { ThreadsIcon } from '../ThreadsIcon';

const SLUG_TO_OPTION: Record<string, string> = {
  foundation: PROGRAM_OPTIONS[0],
  advanced: PROGRAM_OPTIONS[1],
  personalized: PROGRAM_OPTIONS[2],
  'competitive-exams': PROGRAM_OPTIONS[3],
  'academic-counselling': PROGRAM_OPTIONS[4],
};
const STEPS = ['Enquire', 'We reply', 'Discuss the fit', 'Get details & fees', 'Enrol', 'Start learning'];

export default function Contact() {
  const [params] = useSearchParams();
  const program = SLUG_TO_OPTION[params.get('program') ?? ''] ?? '';

  return (
    <section className="wrap">
      <Crumb items={[['Home', '/'], ['Contact']]} />
      <div className="split" style={{ paddingTop: 'clamp(20px,3vw,36px)' }}>
        <div>
          <h1 className="h1">Let's find the right start.</h1>
          <p className="lead" style={{ marginTop: 16 }}>Maria replies to every enquiry personally.</p>
          <div style={{ marginTop: 24 }}>
            {[
              ['sp', 'Threads', '@bridgingstemwith_maria', THREADS],
            ].map(([c, t, v, href]) => (
              <a key={t} href={href} target="_blank" rel="noreferrer" style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '14px 0', borderTop: '1px solid #D9DAD7', textDecoration: 'none' }}>
                <span style={{ width: 36, height: 36, flex: '0 0 auto', borderRadius: 10, background: '#000', color: '#fff', display: 'grid', placeItems: 'center' }} aria-hidden="true">{c === 'sp' && <ThreadsIcon size={20} />}</span>
                <span style={{ flex: 1 }}><strong style={{ display: 'block', fontWeight: 600, fontSize: 14 }}>{t}</strong><span className="small">{v}</span></span>
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
          <p className="eyebrow" style={{ marginTop: 28 }}>How enrolment works</p>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(130px,45%),1fr))', gap: 6 }}>
            {STEPS.map((s, i) => (
              <li key={s} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, padding: '10px 12px', borderRadius: 12, background: i === 5 ? '#0E1B2E' : 'rgba(255,255,255,.7)', color: i === 5 ? '#fff' : '#0F1729' }}>
                <span style={{ fontSize: 11, opacity: 0.55 }}>0{i + 1}</span>{s}
              </li>
            ))}
          </ol>
        </div>
        <div className="panel">
          <Obj name="pencil" style={{ right: -10, top: -24, width: 70 }} r={-20} />
          <h2 className="h2" style={{ fontSize: 'clamp(22px,2.4vw,28px)', marginBottom: 18 }}>Send an enquiry</h2>
          <EnquiryForm
            key={program}
            kind="contact"
            defaults={program ? { program } : {}}
            groups={[{ fields: [
              { name: 'name', label: 'Your name', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'WhatsApp', type: 'tel', required: true },
              { name: 'country', label: 'Country', required: true },
              { name: 'age_level', label: "Student's age and grade", required: true },
              { name: 'program', label: 'Program', type: 'select', options: PROGRAM_OPTIONS, required: true },
              { name: 'message', label: 'Message', type: 'textarea' },
            ] }]}
            success={<>Thank you. We'll reply soon.</>}
          />
        </div>
      </div>
    </section>
  );
}

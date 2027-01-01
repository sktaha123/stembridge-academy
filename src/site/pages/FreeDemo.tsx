import { useSearchParams } from 'react-router-dom';
import EnquiryForm from '../EnquiryForm';
import { Crumb, Obj } from '../ui';

const PROGRAMS = ['Foundation Program (Grades 4–7)', 'Advanced Program (Std 8–12)', 'Personalized 1:1 Learning', 'Competitive Exams (NEET-UG)', 'Not sure yet'];
const SLUG: Record<string, string> = { foundation: PROGRAMS[0], advanced: PROGRAMS[1], personalized: PROGRAMS[2], 'competitive-exams': PROGRAMS[3] };

export default function FreeDemo() {
  const [params] = useSearchParams();
  const program = SLUG[params.get('program') ?? ''] ?? '';
  return (
    <section className="wrap">
      <Crumb items={[['Home', '/'], ['Free demo class']]} />
      <div className="split" style={{ paddingTop: 'clamp(20px,3vw,36px)' }}>
        <div>
          <p className="eyebrow">Free demo class</p>
          <h1 className="h1">Try a class with Maria, free.</h1>
          <p className="lead" style={{ marginTop: 16 }}>Tell us about the student and the subject. We'll get in touch to fix a time that suits you.</p>
          <ol className="body" style={{ marginTop: 24, paddingLeft: 20, display: 'grid', gap: 8 }}>
            <li>Fill in the form.</li>
            <li>We contact you by email or WhatsApp to arrange a time.</li>
            <li>The student joins the live demo class online.</li>
          </ol>
        </div>
        <div className="panel">
          <Obj name="pencil" style={{ right: -10, top: -24, width: 70 }} r={-20} />
          <h2 className="h2" style={{ fontSize: 'clamp(22px,2.4vw,28px)', marginBottom: 18 }}>Book a free demo</h2>
          <EnquiryForm
            key={program}
            kind="demo"
            defaults={program ? { program } : {}}
            submitLabel="Book free demo"
            groups={[{ fields: [
              { name: 'name', label: "Parent's name", required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'WhatsApp number', type: 'tel', required: true },
              { name: 'country', label: 'Country', required: true },
              { name: 'student_name', label: "Student's name", required: true },
              { name: 'grade', label: 'Grade or standard', required: true, placeholder: 'e.g. Grade 6, Std 10' },
              { name: 'program', label: 'Program', type: 'select', options: PROGRAMS, required: true, full: true },
              { name: 'subjects', label: 'Subject for the demo', type: 'checks', options: ['Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology'] },
              { name: 'preferred_time', label: 'Preferred days and time', full: true, placeholder: 'e.g. Weekday evenings, 5–7 pm IST' },
              { name: 'message', label: 'Anything we should know?', type: 'textarea' },
            ] }]}
            success={<>Thank you! Your free demo request has been received. We'll contact you soon to arrange a time.</>}
          />
        </div>
      </div>
    </section>
  );
}

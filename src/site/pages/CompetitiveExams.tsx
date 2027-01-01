import { EXAM_APPROACH, EXAM_UPCOMING } from '../content';
import EnquiryForm from '../EnquiryForm';
import { Art, Cta, FlowSteps, Obj, PageHero, Rows, SecHead } from '../ui';
import { PriceCard, RegionNote } from '../Pricing';
import { useRegion } from '../../lib/region';

const FORMATS = ['Small-group live online sessions', 'Subject-specific preparation', 'Focused revision batches', 'Topic-wise practice sessions', 'Individual academic support, where available'];
const WINDOWS = ['Examination schedules', 'Student interest and demand', 'Subject availability', 'Batch planning and faculty availability'];
const AFTER: [string, string][] = [
  ['We review', 'Your exam and subject requirements.'],
  ['We assess', 'Whether the preparation can be offered.'],
  ['We contact you', 'About availability and a possible start.'],
  ['You enrol', 'If a suitable program is planned.'],
];

export default function CompetitiveExams() {
  // The NEET Revision Batch is offered only to students in India; international visitors don't see it.
  const india = useRegion().region === 'IN';
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Competitive Exams']]}
        eyebrow={<><span className="pill" style={{ background: '#0E1B2E', color: '#fff', border: 0, padding: '4px 10px', marginRight: 8, letterSpacing: 0, textTransform: 'none', fontSize: 11 }}>{india ? '● Now open' : 'Launching soon'}</span>{india ? 'NEET Revision Batch' : 'Competitive examinations'}</>}
        title={<>Competitive<br />Exam Prep</>}
        lead={india ? 'Competitive exams test reasoning, not memory. We build conceptual clarity, analytical thinking and exam practice, starting with a NEET Revision Batch in Biology and Chemistry.' : 'Competitive exams test reasoning, not memory. Our preparation programs are launching soon. Enquire now and we will keep you updated.'}
        actions={india ? [['Register for NEET revision', '/checkout?program=competitive-exams'], ['Other exams', '#other']] : [['Enquire for updates', '#enquire'], ['Our approach', '#approach']]}
        art={<Art image="program-competitive-exams" bg="linear-gradient(150deg,#E4E9EC,#C6D2D6)" objects={[
          { name: 'dna', style: { left: '10%', top: '10%', width: '18%' }, r: -10 },
          { name: 'flask', style: { right: '12%', top: '10%', width: '20%' }, r: 8 },
          { name: 'molecule', style: { left: '36%', top: '34%', width: '26%' } },
          { name: 'books', style: { left: '6%', bottom: '8%', width: '24%' } },
          { name: 'cap', style: { right: '8%', bottom: '10%', width: '22%' }, r: 6 },
        ]} />}
        stats={india ? [['NEET', 'Revision batch, India'], ['2', 'Subjects: Bio, Chem'], ['~12', 'Classes a month per subject']] : [['Soon', 'Programs launching'], ['30+', 'Exams in the pipeline']]}
      />

      {india && (
        <section id="neet" className="wrap sec split" style={{ alignItems: 'center', scrollMarginTop: 16 }}>
          <div>
            <p className="eyebrow">Now open · India only</p>
            <h2 className="h2">NEET Revision Batch</h2>
            <p className="body" style={{ marginTop: 14, maxWidth: 460 }}>Focused revision in Biology and Chemistry for NEET-UG aspirants in India. Choose Biology, Chemistry or both. Each subject has 3 live classes a week, about 12 classes a month.</p>
            <table className="tbl" style={{ marginTop: 16 }}><tbody>
              <tr><th scope="row">Subjects</th><td>Biology, Chemistry</td></tr>
              <tr><th scope="row">Classes</th><td>3 a week per subject (about 12 a month)</td></tr>
              <tr><th scope="row">Format</th><td>Live online, small group</td></tr>
              <tr><th scope="row">Includes</th><td>Topic-wise revision, application questions, exam-style problem-solving, regular progress evaluation</td></tr>
            </tbody></table>
          </div>
          <PriceCard slug="competitive-exams" title="Monthly fees" action={['Choose subjects and register', '/checkout?program=competitive-exams']} />
        </section>
      )}

      <section id="approach" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <SecHead eyebrow="Our approach" title="Preparation begins with understanding" />
        <Rows items={EXAM_APPROACH} min={300} />
      </section>

      <section id="other" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <div className="band on-dark">
          <span className="deco-sm"><Obj name="globe" style={{ right: 20, top: 14, width: 80 }} /></span>
          <p className="eyebrow" style={{ color: '#A3A5AB' }}><span className="pill" style={{ background: '#FFD23F', color: '#101828', border: 0, padding: '3px 10px', marginRight: 8, letterSpacing: 0, textTransform: 'none', fontSize: 12 }}>Launching soon</span>Other competitive examinations</p>
          <h2 className="h2" style={{ maxWidth: 620, marginBottom: 12 }}>Exams we're working towards</h2>
          <p className="body" style={{ maxWidth: 620, marginBottom: 24, color: '#D0D5DD', position: 'relative' }}>These programs are not open for registration yet. <a href="#enquire" style={{ color: '#FFD23F', fontWeight: 700 }}>Enquire now</a> to tell us which exam you are preparing for and get updates when it launches.</p>
          <div className="exams" style={{ position: 'relative' }}>
            {EXAM_UPCOMING.map((part) => (
              <div key={part.part} className="exam-part">
                <h3 className="h3"><span className="exam-letter">{part.part}</span>{part.title}</h3>
                {part.groups.map((g) => (
                  <div key={g.group} style={{ marginTop: 12 }}>
                    <p className="small" style={{ margin: '0 0 8px', color: '#A9B3C6' }}>{g.group}</p>
                    <div className="pills">{g.items.map((x) => <span key={x} className="pill" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.16)', color: '#E7E8EA', fontSize: 12, padding: '5px 10px' }}>{x}</span>)}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="small" style={{ marginTop: 24, position: 'relative', maxWidth: 720 }}>These are potential upcoming offerings. Listing an exam does not mean its batch is open. Availability, subjects, eligibility and start dates are confirmed individually. AP, IB, IGCSE and A-Level are academic pathways rather than competitive exams in the strict sense.</p>
        </div>
      </section>

      <section className="wrap sec split">
        <div>
          <p className="eyebrow">Learning format</p>
          <h2 className="h2" style={{ fontSize: 'clamp(24px,2.6vw,34px)' }}>Shaped around each exam</h2>
          <ul className="ticks">{FORMATS.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="small">Batch size, schedule, frequency and duration are announced with each batch.</p>
        </div>
        <div>
          <p className="eyebrow">Registration</p>
          <h2 className="h2" style={{ fontSize: 'clamp(24px,2.6vw,34px)' }}>Opens periodically</h2>
          <p className="body" style={{ margin: '12px 0 4px' }}>Batches are introduced at selected times in the year. Windows depend on:</p>
          <ul className="ticks">{WINDOWS.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="small">Follow <a href="https://www.threads.net/@bridgingstemwith_maria" target="_blank" rel="noreferrer">@bridgingstemwith_maria</a> on Threads so you don't miss the next window.</p>
        </div>
      </section>

      <section id="enquire" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <SecHead eyebrow="Enquire" title="Your next academic goal could start here" text="Preparing for an exam that isn't listed as active yet? Register your interest anyway." />
        <FlowSteps items={AFTER} />
        <div className="panel" style={{ marginTop: 'clamp(20px,3vw,32px)' }}>
          <EnquiryForm
            kind="competitive"
            submitLabel="Register interest"
            groups={[
              { legend: 'Student', fields: [
                { name: 'student_name', label: "Student's full name", required: true },
                { name: 'age', label: 'Age', type: 'number' },
                { name: 'level', label: 'Current grade or level', required: true },
                { name: 'country', label: 'Country', required: true },
                { name: 'curriculum', label: 'Curriculum, if applicable' },
              ] },
              { legend: 'Examination', fields: [
                { name: 'program', label: 'Exam you are preparing for', required: true, placeholder: 'e.g. NEET-UG' },
                { name: 'subjects', label: 'Subjects needing preparation' },
                { name: 'exam_year', label: 'Target exam year' },
                { name: 'prep_level', label: 'Current preparation level', type: 'select', options: ['Just starting', 'Some preparation', 'Well prepared, need practice'] },
              ] },
              { legend: 'Preferences', fields: [
                { name: 'format', label: 'Preferred format', type: 'select', options: ['Small-group live', 'Individual 1:1', 'Either'] },
                { name: 'frequency', label: 'Preferred frequency', placeholder: 'e.g. 3 sessions a week' },
                { name: 'schedule', label: 'Preferred schedule', placeholder: 'e.g. weekday evenings' },
                { name: 'message', label: 'Any specific requirements', type: 'textarea', full: true },
              ] },
              { legend: 'Contact', fields: [
                { name: 'name', label: 'Parent or guardian name', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'phone', label: 'WhatsApp number', type: 'tel' },
              ] },
            ]}
            success={<>Thank you. We'll review your requirements and contact you about availability.</>}
          />
          <p className="small" style={{ marginTop: 14 }}>Submitting an enquiry does not guarantee that a batch will launch or that enrolment is confirmed.</p>
        </div>
      </section>

      <Cta title="Let your preparation begin with understanding." primary={india ? ['Register for NEET revision', '/checkout?program=competitive-exams'] : ['Enquire for updates', '#enquire']} secondary={['Send a message', '/contact']} />
      <div className="wrap" style={{ padding: '14px 0 28px' }}><RegionNote /></div>
    </>
  );
}

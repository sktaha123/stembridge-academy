import { EXAM_APPROACH, EXAM_UPCOMING } from '../content';
import EnquiryForm from '../EnquiryForm';
import { Art, Cta, FlowSteps, Obj, PageHero, Rows, SecHead } from '../ui';

const EMPHASIS = ['Strong conceptual foundations', 'Subject-specific understanding', 'Application-based learning', 'Analytical and logical reasoning', 'Exam-oriented practice', 'Structured revision and assessments'];
const FORMATS = ['Small-group live online sessions', 'Subject-specific preparation', 'Focused revision batches', 'Topic-wise practice sessions', 'Individual academic support, where available'];
const WINDOWS = ['Examination schedules', 'Student interest and demand', 'Subject availability', 'Batch planning and faculty availability'];
const AFTER: [string, string][] = [
  ['We review', 'Your exam and subject requirements.'],
  ['We assess', 'Whether the preparation can be offered.'],
  ['We contact you', 'About availability and a possible start.'],
  ['You enrol', 'If a suitable program is planned.'],
];

export default function CompetitiveExams() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Competitive Exams']]}
        eyebrow={<><span className="pill" style={{ background: '#0E1B2E', color: '#fff', border: 0, padding: '4px 10px', marginRight: 8, letterSpacing: 0, textTransform: 'none', fontSize: 11 }}>● Now offered</span>NEET-UG</>}
        title={<>Competitive<br />Exam Prep</>}
        lead="Prepare with purpose. Think beyond the ordinary. Concept-first NEET-UG preparation now, with more national and international exams on the way."
        actions={[['Register for NEET-UG', '/checkout?program=competitive-exams'], ['Register interest', '#enquire']]}
        art={<Art image="program-competitive-exams" bg="linear-gradient(150deg,#E4E9EC,#C6D2D6)" objects={[
          { name: 'dna', style: { left: '10%', top: '10%', width: '18%' }, r: -10 },
          { name: 'flask', style: { right: '12%', top: '10%', width: '20%' }, r: 8 },
          { name: 'molecule', style: { left: '36%', top: '34%', width: '26%' } },
          { name: 'books', style: { left: '6%', bottom: '8%', width: '24%' } },
          { name: 'cap', style: { right: '8%', bottom: '10%', width: '22%' }, r: 6 },
        ]} />}
        stats={[['NEET-UG', 'Offered now'], ['2', 'Subjects: Bio, Chem'], ['30+', 'Exams in the pipeline']]}
      />

      <section className="wrap sec split" style={{ alignItems: 'center' }}>
        <div>
          <p className="eyebrow">About the program</p>
          <h2 className="h2">Preparing learners for their next academic challenge.</h2>
          <p className="body" style={{ marginTop: 14, maxWidth: 480 }}>Competitive exams test conceptual clarity, analytical thinking and the ability to apply knowledge to unfamiliar questions. Not memory.</p>
          <div className="pills" style={{ marginTop: 18 }}>
            {EMPHASIS.map((t) => <span key={t} className="pill">{t}</span>)}
          </div>
        </div>
        <div className="panel">
          <p className="eyebrow">Currently offered · NEET-UG</p>
          <p className="small" style={{ margin: '0 0 12px' }}>For students aspiring to medical and allied health sciences.</p>
          <table className="tbl"><tbody>
            <tr><th scope="row">Subjects</th><td>Biology, Chemistry</td></tr>
            <tr><th scope="row">Format</th><td>Live online sessions</td></tr>
            <tr><th scope="row">Batch</th><td>Small group, subject to availability</td></tr>
            <tr><th scope="row">Includes</th><td>Topic-wise learning and revision, application questions, exam-style problem-solving, regular progress evaluation</td></tr>
            <tr><th scope="row">Registration</th><td>During announced enrolment windows</td></tr>
          </tbody></table>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Our approach" title="Preparation begins with understanding" />
        <Rows items={EXAM_APPROACH} min={300} />
      </section>

      <section className="wrap sec">
        <div className="band on-dark">
          <span className="deco-sm"><Obj name="globe" style={{ right: 20, top: 14, width: 80 }} /></span>
          <p className="eyebrow" style={{ color: '#A3A5AB' }}>Upcoming programs</p>
          <h2 className="h2" style={{ maxWidth: 620, marginBottom: 24 }}>Exams we're working towards</h2>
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

      <Cta title="Let your preparation begin with understanding." primary={['Register for NEET-UG', '/checkout?program=competitive-exams']} secondary={['Send a message', '/contact']} />
    </>
  );
}

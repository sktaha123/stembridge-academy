import EnquiryForm from '../EnquiryForm';
import { Art, FlowSteps, KeyGrid, PageHero, Rows, SecHead } from '../ui';

const FOR_STUDENTS = ['Academic difficulties', 'Unsure of strengths or goals', 'Subject selection', 'Exploring academic pathways', 'Considering competitive exams', 'Going beyond the curriculum'];
const FOR_PARENTS = ["Concerned about your child's progress", "Understanding your child's learning needs", 'Exploring homeschooling or other approaches', 'Unsure which program suits your child', 'Subject choices and academic planning', 'Supporting conceptual development'];
const TOPICS: [string, string][] = [
  ['Performance and learning gaps', 'Academic challenges, subject difficulties and where extra support may help.'],
  ['Subject selection and direction', "Choices based on the student's interests, level and aspirations."],
  ['Learning approaches', 'Conceptual learning, study habits and independent learning.'],
  ['School curriculum and homeschooling', 'Different learning arrangements and possible STEM pathways.'],
  ['Competitive exam guidance', 'Exam options, preparation requirements and readiness.'],
  ['Academic goal setting', 'Learning priorities and practical goals.'],
];
const STEPS: [string, string][] = [
  ['Enquire', 'Tell us if you are a student, parent or both.'],
  ['Share your concerns', 'Briefly describe what you would like to discuss.'],
  ['Schedule', 'Choose from the appointment times offered.'],
  ['Meet online', 'A private one-on-one session with Maria.'],
  ['Next steps', 'Possible options based on your requirements.'],
];
const DETAILS: [string, string][] = [
  ['Counsellor', 'Maria Shaikh, Founder'],
  ['Mode', 'Online, private one-on-one'],
  ['Participants', 'Students, parents or both'],
  ['Duration', 'As announced during booking'],
  ['Scheduling', 'By appointment'],
  ['Fees', 'Shared before booking'],
];

export default function Counselling() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Academic Counselling']]}
        eyebrow="1:1 with the founder · Online"
        title={<>Academic<br />Counselling</>}
        lead="A private conversation with Maria Shaikh to bring clarity to a student's learning journey. Personalized guidance, informed decisions, clearer direction."
        actions={[['Book a consultation', '#enquire']]}
        art={<Art image="program-academic-counselling" bg="counselling" objects={[
          { name: 'bulb', style: { left: '12%', top: '12%', width: '22%' } },
          { name: 'books', style: { right: '10%', top: '26%', width: '28%' } },
          { name: 'cap', style: { left: '30%', bottom: '10%', width: '24%' }, r: -6 },
        ]} />}
      />

      <section className="wrap sec">
        <SecHead eyebrow="Who it's for" title="Students, parents, or both together" />
        <div className="split">
          <div>
            <h3 className="h3" style={{ fontSize: 18 }}>For students</h3>
            <ul className="ticks">{FOR_STUDENTS.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div>
            <h3 className="h3" style={{ fontSize: 18 }}>For parents</h3>
            <ul className="ticks">{FOR_PARENTS.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <p className="small">Joint sessions are available for families who want to plan together.</p>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="What we can discuss" title="Guided by your questions, not a script" />
        <Rows items={TOPICS} min={300} />
      </section>

      <section className="wrap sec">
        <div className="band on-dark">
          <h2 className="h2" style={{ marginBottom: 14 }}>How booking works</h2>
          <FlowSteps items={STEPS} dark />
        </div>
      </section>

      <section id="enquire" className="wrap sec split" style={{ scrollMarginTop: 16 }}>
        <div>
          <p className="eyebrow">Session details</p>
          <h2 className="h2" style={{ fontSize: 'clamp(24px,2.6vw,34px)', marginBottom: 16 }}>Every question deserves the right conversation</h2>
          <KeyGrid rows={DETAILS} />
          <p className="small" style={{ marginTop: 16 }}>This is academic guidance about learning, subjects and study. It is not clinical or psychological counselling.</p>
        </div>
        <div className="panel">
          <h2 className="h2" style={{ fontSize: 'clamp(22px,2.4vw,28px)', marginBottom: 18 }}>Book your consultation</h2>
          <EnquiryForm
            kind="counselling"
            program="Academic Counselling"
            submitLabel="Send booking request"
            groups={[{ fields: [
              { name: 'name', label: 'Full name', required: true },
              { name: 'booking_as', label: 'Booking as', type: 'select', options: ['Student', 'Parent', 'Both'], required: true },
              { name: 'level', label: "Student's age and level", required: true },
              { name: 'country', label: 'Country', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'WhatsApp number', type: 'tel' },
              { name: 'topic', label: 'What would you like to discuss?', type: 'select', options: TOPICS.map(([t]) => t).concat('Something else') },
              { name: 'preferred_time', label: 'Preferred time and time zone', placeholder: 'e.g. weekday evenings, IST' },
              { name: 'message', label: 'Brief description of your concerns', type: 'textarea', full: true, required: true },
            ] }]}
            success={<>Thank you. We'll review your request and contact you with available times and the fee.</>}
          />
        </div>
      </section>
    </>
  );
}

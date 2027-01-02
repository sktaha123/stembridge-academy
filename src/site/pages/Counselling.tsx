import EnquiryForm from '../EnquiryForm';
import { PriceCard } from '../Pricing';
import { Art, FlowSteps, KeyGrid, PageHero, Rows, SecHead } from '../ui';

const FOR_STUDENTS = ['Academic difficulties', 'Unsure of strengths or goals', 'Subject selection', 'Exploring academic pathways', 'Considering competitive exams', 'Going beyond the curriculum'];
const FOR_PARENTS = ["Concerned about your child's progress", "Understanding your child's learning needs", 'Exploring homeschooling or other approaches', 'Unsure which program suits your child', 'Subject choices and academic planning', 'Supporting conceptual development'];
const TOPICS: [string, string][] = [
  ['Academic progress', 'Understanding where the student stands and how they are progressing.'],
  ['Learning difficulties and gaps', 'Identifying difficulties and knowledge gaps, and where extra support may help.'],
  ['Subject selection', "Choosing subjects that fit the student's interests, level and aims."],
  ['Academic pathways', 'Exploring the routes that lead towards a student’s goals.'],
  ['Competitive exam planning', 'Exam options, preparation requirements, readiness and timelines.'],
  ['Homeschooling and alternatives', 'Exploring homeschooling and other learning pathways.'],
  ['Guidance for parents', 'Support for parents making academic decisions for their child.'],
];
const STEPS: [string, string][] = [
  ['Enquire', 'Tell us if you are a student, parent or both.'],
  ['Share your concerns', 'Briefly describe what you would like to discuss.'],
  ['Schedule', 'Choose from the appointment times offered.'],
  ['Meet online', 'A private one-on-one session with us.'],
  ['Next steps', 'Possible options based on your requirements.'],
];
const DETAILS: [string, string][] = [
  ['Format', 'Online, one-to-one'],
  ['Duration', '45–60 minutes'],
  ['Counsellor', 'Maria Shaikh, Founder of STEMbridge Academy'],
  ['Scheduling', 'By appointment'],
];

export default function Counselling() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Academic Counselling']]}
        eyebrow="1:1 with the founder · Online"
        title={<>Academic Counselling<br />with the Founder</>}
        lead={<>
          Book a personalised one-to-one academic counselling session with Maria Shaikh, Founder of STEMbridge Academy.
          <span className="lead-more">Whether you're a student navigating academic challenges or a parent seeking guidance, discuss learning gaps, subject choices, academic pathways, competitive examinations and future academic goals.</span>
          <span className="lead-more">Get clarity, direction and personalised guidance to make informed academic decisions.</span>
        </>}
        actions={[['Book Your Session', '/registration?program=academic-counselling'], ['Fees', '#fees']]}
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
          <div id="fees" style={{ marginTop: 20, scrollMarginTop: 16 }}><PriceCard slug="academic-counselling" title="Session fee" /></div>
          <p className="small" style={{ marginTop: 16 }}>This is academic guidance about learning, subjects and study. It is not clinical or psychological counselling.</p>
        </div>
        <div className="panel">
          <h2 className="h2" style={{ fontSize: 'clamp(22px,2.4vw,28px)', marginBottom: 8 }}>Book a session</h2>
          <p className="small" style={{ margin: '0 0 18px' }}>Send your request and we will reply with available times. Sessions are private, online and one-to-one with us.</p>
          <EnquiryForm
            kind="counselling"
            program="Academic Counselling"
            submitLabel="Book Your Session"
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
            success={<>Thank you. We'll review your request and contact you with available times to confirm your session.</>}
          />
        </div>
      </section>
    </>
  );
}

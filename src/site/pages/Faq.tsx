import { Link } from 'react-router-dom';
import { Crumb, Cta } from '../ui';

const FAQ: { group: string; items: [string, string][] }[] = [
  { group: 'General', items: [
    ['What is STEMbridge with Maria?', 'An online STEM academy founded by Maria. We focus on conceptual understanding, logical reasoning, critical thinking and independent problem-solving in Mathematics and Science.'],
    ['Is STEMbridge an online academy?', 'Yes. All classes are live and interactive, held online.'],
    ['What is the medium of instruction?', 'English. The medium of instruction is English for all students and all programs.'],
    ['Which countries can students join from?', 'Students can join from anywhere in the world. Sessions are online, and for one-on-one learning we ask for your time zone.'],
    ['Which grades or academic levels are supported?', 'Foundation covers Grades 4–7, Advanced covers Standards 8–12, and Personalised 1:1 runs from Grade 4 to university level, depending on the subject.'],
    ['Is STEMbridge suitable for homeschooling students?', 'Yes. Homeschooled and independent learners can join Foundation or Advanced batches, or learn one-on-one at their own pace. Send an enquiry with the learner\'s age, level and curriculum, and we\'ll suggest where to start.'],
  ] },
  { group: 'Programs', items: [
    ['What is the difference between Foundation and Advanced?', 'Foundation (Grades 4–7) teaches Science and Mathematics with strong concepts and confident problem-solving. Advanced (Standards 8–12) covers Biology, Chemistry, Physics and Maths, with depth matched to each standard, from middle school to board and entrance-exam foundations.'],
    ['How does Personalised 1:1 learning work?', 'You tell us what you want to learn. We have an initial discussion, prepare an individual learning roadmap, and schedule live one-on-one sessions at mutually agreed times. The plan adapts as you progress.'],
    ['Can students request their own subjects and topics?', 'Yes, in Personalised 1:1. There is no fixed syllabus: students can request any STEM subject, chapter or topic, inside or beyond their curriculum.'],
    ['Can a student join more than one program?', 'Yes.'],
    ['Do you offer academic counselling?', 'Yes. Private one-on-one academic counselling with us is available online, by appointment, for students, parents or both. It covers learning gaps, subject choices, study approaches, homeschooling and exam readiness. It is academic guidance, not clinical or psychological counselling. The session fee is shown on the Academic Counselling page for your region.'],
    ['Is competitive examination preparation available?', 'Yes. NEET-UG preparation in Biology and Chemistry is offered now. Other examinations are planned; you can register your interest on the Competitive Exams page.'],
  ] },
  { group: 'Classes and teaching', items: [
    ['Are classes live or recorded?', 'Classes are live and interactive. Recordings are not shared.'],
    ['How are students assessed?', 'Through worksheets, weekly practice, monthly topic-based tests and individual feedback. Personalised 1:1 students receive regular progress evaluations.'],
    ['Will students receive learning materials?', 'Yes. Students receive notes, worksheets and practice questions suited to their grade or plan.'],
    ['Are classes individual or in groups?', 'Foundation, Advanced and Competitive Exam classes are in small batches, arranged mostly with students in your time zone and region for better compatibility. If you request it, we can move you to another batch, depending on availability. Personalised 1:1 is individual, and 1:1 classes can also be arranged for the Foundation or Advanced program, depending on the availability of seats and slots.'],
    ['Can parents receive progress updates?', 'Yes. Parents receive regular reports on what the student is learning, their progress and where support is needed.'],
  ] },
  { group: 'Enrolment and fees', items: [
    ['How can students enroll?', 'Create an account, choose the program and subjects, review the fee summary and pay online. For Personalised classes and Academic Counselling, send an enquiry and we will get back to you.'],
    ['Can parents request a trial session?', 'Yes, in fact we encourage it. Book a free demo class first so we can discuss the student\'s learning requirements and suitability, and then enrol once you are satisfied with the demo lecture.'],
    ['How are fees determined?', 'Each program page shows its monthly fees. You can pay monthly, for three months at a time, or for the full course in one instalment. Combo prices apply when you choose two subjects. Personalised class fees are quoted individually after we review your enquiry.'],
    ['What payment methods are available?', 'You can pay by credit card, debit card, UPI, netbanking, digital wallets or bank transfer. Card, UPI, netbanking and wallet payments are made securely online; for a bank transfer, ask us for the details.'],
  ] },
];

export default function Faq() {
  return (
    <>
      <section className="wrap">
        <Crumb items={[['Home', '/'], ['FAQ']]} />
        <div className="sec-head" style={{ paddingTop: 'clamp(20px,3vw,36px)' }}>
          <h1 className="h1">FAQ</h1>
          <p className="body">More questions? <Link to="/contact">Send us a message</Link>.</p>
        </div>
      </section>
      <section className="wrap faq" style={{ display: 'grid', gap: 'clamp(28px,4vw,44px)', paddingTop: 12 }}>
        {FAQ.map((g) => (
          <div key={g.group} className="faqg">
            <h2 className="h3" style={{ fontSize: 18, paddingTop: 14 }}>{g.group}</h2>
            <div>{g.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        ))}
      </section>
      <Cta title="Still have a question?" primary={['Send a message', '/contact']} />
    </>
  );
}

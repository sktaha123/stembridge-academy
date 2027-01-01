import { Link } from 'react-router-dom';
import { Crumb, Cta } from '../ui';

const FAQ: { group: string; items: [string, string][] }[] = [
  { group: 'General', items: [
    ['What is STEMbridge Academy?', 'An online STEM academy founded by Maria Shaikh, a postgraduate in Biochemistry. We focus on conceptual understanding, logical reasoning, critical thinking and independent problem-solving in Mathematics and Science.'],
    ['Is STEMbridge an online academy?', 'Yes. All classes are live and interactive, held online.'],
    ['Which countries can students join from?', 'Students can join from India and from other countries. Sessions are online, and for one-on-one learning we ask for your time zone.'],
    ['Which grades or academic levels are supported?', 'Foundation covers Grades 4–7, Advanced covers Standards 8–12, and Personalized 1:1 runs from Grade 4 to university level, depending on the subject.'],
    ['Is STEMbridge suitable for homeschooling students?', 'Yes. Homeschooled students can join our structured programs or learn one-on-one. See the Homeschooling page.'],
  ] },
  { group: 'Programs', items: [
    ['What is the difference between Foundation and Advanced?', 'Foundation (Grades 4–7) teaches Science and Mathematics with strong concepts and confident problem-solving. Advanced (Standards 8–12) covers Biology, Chemistry, Physics and Maths, with depth matched to each standard, from middle school to board and entrance-exam foundations.'],
    ['How does Personalized 1:1 learning work?', 'You tell us what you want to learn. We have an initial discussion, prepare an individual learning roadmap, and schedule live one-on-one sessions at mutually agreed times. The plan adapts as you progress.'],
    ['Can students request their own subjects and topics?', 'Yes, in Personalized 1:1. There is no fixed syllabus: students can request any STEM subject, chapter or topic, inside or beyond their curriculum.'],
    ['Can a student join more than one program?', '[Answer to be confirmed by the academy.]'],
    ['Is competitive examination preparation available?', 'Yes. NEET-UG preparation in Biology and Chemistry is offered now. Other examinations are planned; you can register your interest on the Competitive Exams page.'],
  ] },
  { group: 'Classes and teaching', items: [
    ['Are classes live or recorded?', 'Classes are live and interactive. [Whether recordings are shared is to be confirmed by the academy.]'],
    ['How are students assessed?', 'Through worksheets, weekly practice, monthly topic-based tests and individual feedback. Personalized 1:1 students receive regular progress evaluations.'],
    ['Will students receive learning materials?', 'Yes. Students receive notes, worksheets and practice questions suited to their grade or plan.'],
    ['Are classes individual or in groups?', 'Foundation, Advanced and Competitive Exam classes are in small batches. Personalized 1:1 is individual.'],
    ['Can parents receive progress updates?', 'Yes. Parents receive regular reports on what the student is learning, their progress and where support is needed.'],
  ] },
  { group: 'Enrollment and fees', items: [
    ['How can students enroll?', 'Send an enquiry through our website or WhatsApp. We will discuss the right program, share details and fees, and then complete enrollment.'],
    ['Can parents request a trial session?', '[Answer to be confirmed by the academy.]'],
    ['How are fees determined?', 'Batch program fees are shared when you enquire. Personalized 1:1 fees are quoted individually, based on the learning requirements.'],
    ['Are international students accepted?', 'Yes. Learners from outside India are welcome.'],
    ['What payment methods are available?', '[Payment methods to be confirmed by the academy.]'],
  ] },
];

export default function Faq() {
  return (
    <>
      <section className="wrap">
        <Crumb items={[['Home', '/'], ['FAQ']]} />
        <div style={{ paddingTop: 40, maxWidth: 760 }}>
          <p className="eyebrow">Frequently asked questions</p>
          <h1 className="h1">Questions from parents and students</h1>
          <p className="lead" style={{ marginTop: 24 }}>Can't find your answer? <Link to="/contact">Send us a message</Link> or WhatsApp +91 81698 72466.</p>
        </div>
      </section>
      <section className="wrap sec faq" style={{ paddingTop: 56, display: 'grid', gap: 44 }}>
        {FAQ.map((g) => (
          <div key={g.group} style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
            <h2 className="h3" style={{ flex: '0 1 240px', fontSize: 24 }}>{g.group}</h2>
            <div style={{ flex: '1 1 480px' }}>
              {g.items.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>
      <Cta title="Still have a question?" primary={['Message us', '/contact']} secondary={['WhatsApp', 'https://wa.me/918169872466']} />
    </>
  );
}

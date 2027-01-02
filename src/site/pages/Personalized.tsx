import { P11_EXAMPLES, P11_FORMAT, P11_STEPS } from '../content';
import EnquiryForm from '../EnquiryForm';
import { ProgramSlots } from '../Pricing';
import { Art, Cta, FlowSteps, KeyGrid, Obj, PageHero } from '../ui';

const LEVELS = ['Gr 4', 'Gr 6', 'Gr 8', 'Gr 10', 'Gr 12', 'Uni'];

export default function Personalised() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Personalised 1:1']]}
        eyebrow="One-on-one · Live online"
        title={<>Personalised<br />1:1 Learning</>}
        lead="No fixed syllabus. You choose what to learn; we build the plan, the materials and the pace around you."
        actions={[['Register now', '/registration?program=personalized'], ['How it works', '#how']]}
        art={<Art image="program-personalized" bg="radial-gradient(circle at 50% 60%,#3A3350,#1F1D28)" objects={[
          { name: 'molecule', style: { left: '8%', top: '10%', width: '20%' } },
          { name: 'bulb', style: { right: '10%', top: '8%', width: '18%' }, r: 6 },
          { name: 'globe', style: { left: '36%', top: '30%', width: '28%' } },
          { name: 'pencil', style: { left: '8%', bottom: '10%', width: '18%' }, r: -14 },
          { name: 'pi', style: { right: '10%', bottom: '10%', width: '16%' }, r: 8 },
        ]} />}
        stats={[['1 : 1', 'Individual sessions'], ['Any', 'STEM topic'], ['Gr 4 → Uni', 'Academic level'], ['Flexible', 'Schedule and pace']]}
      />

      <section className="wrap sec split" style={{ alignItems: 'center' }}>
        <div>
          <p className="eyebrow">What can you learn?</p>
          <h2 className="h2">Strengthen, understand, explore or discover</h2>
          <p className="body" style={{ marginTop: 12, maxWidth: 440 }}>One subject or several, a single chapter, a weak spot, or something beyond school. Students have asked about:</p>
          <div className="pills" style={{ marginTop: 16 }}>{P11_EXAMPLES.map((e) => <span key={e} className="pill">{e}</span>)}</div>
        </div>
        <div className="panel">
          <p className="eyebrow" style={{ marginBottom: 14 }}>Academic level</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 170 }}>
            {LEVELS.map((g, i) => (
              <div key={g} style={{ flex: 1, minWidth: 0, height: `${30 + i * 14}%`, borderRadius: 12, background: i === 5 ? '#2A56F5' : `rgba(42,86,245,${0.12 + i * 0.12})`, display: 'flex', alignItems: 'flex-end', padding: 8, fontSize: 11, fontWeight: 600, color: i >= 3 ? '#fff' : '#17306F' }}>{g}</div>
            ))}
          </div>
          <p className="small" style={{ marginTop: 12 }}>Depending on the subject.</p>
        </div>
      </section>


      <section id="how" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <div className="band on-dark">
          <span className="deco-sm"><Obj name="cap" style={{ right: 20, top: 8, width: 80 }} r={8} /></span>
          <h2 className="h2" style={{ marginBottom: 14 }}>From curiosity to confidence</h2>
          <FlowSteps items={P11_STEPS} dark />
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="h2" style={{ fontSize: 'clamp(24px,2.6vw,32px)', marginBottom: 12 }}>Format</h2>
        <KeyGrid rows={P11_FORMAT.filter(([k]) => !['Learning mode', 'Format', 'Academic level'].includes(k))} />
      </section>

      <section className="wrap sec">
        <div id="enquire" className="panel" style={{ scrollMarginTop: 16, maxWidth: 860 }}>
          <h2 className="h2" style={{ fontSize: 'clamp(24px,2.6vw,32px)' }}>Tell us what you want to learn</h2>
          <ProgramSlots slug="personalized" style={{ marginTop: 10 }} />
          <p className="small" style={{ margin: '8px 0 20px' }}>Classes are shaped around the student's academic level, learning needs, subjects and goals, so there is no fixed fee. Our team will review your enquiry and get back to you with personalised fee details.</p>
          <EnquiryForm
            kind="personalized"
            program="Personalised 1:1 Learning"
            groups={[
              { legend: 'Student', fields: [
                { name: 'student_name', label: "Student's name", required: true },
                { name: 'level', label: 'Grade or level', required: true },
                { name: 'age', label: 'Age', type: 'number' },
                { name: 'country', label: 'Country', required: true },
                { name: 'curriculum', label: 'Curriculum' },
              ] },
              { legend: 'Learning', fields: [
                { name: 'subjects', label: 'Subjects', required: true, full: true },
                { name: 'topics', label: 'Learning requirements and goals', type: 'textarea', required: true },
                { name: 'objectives', label: 'Aim', type: 'checks', options: ['Improve grades', 'Understand concepts', 'Go advanced', 'Exam prep', 'Explore something new'] },
                { name: 'frequency', label: 'Sessions per week' },
                { name: 'time', label: 'Preferred days and time' },
                { name: 'time_zone', label: 'Time zone' },
              ] },
              { legend: 'Contact', fields: [
                { name: 'name', label: 'Parent or your name', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'phone', label: 'WhatsApp', type: 'tel', required: true },
                { name: 'message', label: 'Anything else', type: 'textarea' },
              ] },
            ]}
            submitLabel="Send request"
            success={<>Thank you. Our team will review your enquiry and get back to you with a plan and personalised fee details.</>}
          />
        </div>
      </section>

      <Cta title="What are you curious about?" primary={['Register now', '/registration?program=personalized']} secondary={['Send a message', '/contact']} />
    </>
  );
}

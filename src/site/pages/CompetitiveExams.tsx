import { EXAM_APPROACH, EXAM_UPCOMING } from '../content';
import EnquiryForm from '../EnquiryForm';
import { Art, Cta, Obj, PageHero, Rows, SecHead } from '../ui';

export default function CompetitiveExams() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Competitive Exams']]}
        eyebrow={<><span className="pill" style={{ background: '#1F5F52', color: '#fff', border: 0, padding: '4px 10px', marginRight: 8, letterSpacing: 0, textTransform: 'none', fontSize: 11 }}>● Now offered</span>NEET-UG</>}
        title={<>Competitive<br />Exam Prep</>}
        lead="Concept-first NEET-UG preparation in Biology and Chemistry. More national and international exams are on the way."
        actions={[['Register for NEET-UG', '/checkout?program=competitive-exams'], ['Register interest', '#enquire']]}
        art={<Art image="program-competitive-exams" bg="linear-gradient(150deg,#E4E9EC,#9BB0A5)" objects={[
          { name: 'dna', style: { left: '10%', top: '10%', width: '18%' }, r: -10 },
          { name: 'flask', style: { right: '12%', top: '10%', width: '20%' }, r: 8 },
          { name: 'molecule', style: { left: '36%', top: '34%', width: '26%' } },
          { name: 'books', style: { left: '6%', bottom: '8%', width: '24%' } },
          { name: 'cap', style: { right: '8%', bottom: '10%', width: '22%' }, r: 6 },
        ]} />}
        stats={[['NEET-UG', 'Offered now'], ['2', 'Subjects: Bio, Chem'], ['Small', 'Group batches'], ['20+', 'Exams planned']]}
      />

      <section className="wrap sec split" style={{ alignItems: 'center' }}>
        <div>
          <p className="eyebrow">What exams really test</p>
          <h2 className="h2">Not memory. Reasoning.</h2>
          <div className="pills" style={{ marginTop: 16 }}>
            <span className="pill" style={{ textDecoration: 'line-through', color: '#6B6E74' }}>Memorising</span>
            {['Conceptual clarity', 'Analytical thinking', 'Problem-solving', 'Unfamiliar questions'].map((t) => <span key={t} className="pill" style={{ background: '#E4E9EC', borderColor: '#9BB0A5' }}>{t}</span>)}
          </div>
        </div>
        <div className="panel">
          <p className="eyebrow">NEET-UG batch</p>
          <table className="tbl"><tbody>
            <tr><th scope="row">Subjects</th><td>Biology, Chemistry</td></tr>
            <tr><th scope="row">Format</th><td>Live online, small groups</td></tr>
            <tr><th scope="row">Includes</th><td>Topic-wise learning, application questions, exam-style practice, revision and progress checks</td></tr>
            <tr><th scope="row">Registration</th><td>During announced enrolment windows</td></tr>
          </tbody></table>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead title="How we prepare" />
        <Rows items={EXAM_APPROACH} min={300} />
      </section>

      <section className="wrap sec">
        <div className="band on-dark">
          <span className="deco-sm"><Obj name="globe" style={{ right: 20, top: 14, width: 80 }} /></span>
          <p className="eyebrow" style={{ color: '#A3A5AB' }}>Coming soon</p>
          <h2 className="h2" style={{ maxWidth: 560, marginBottom: 20 }}>Exams we're planning next</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap: 20, position: 'relative' }}>
            {EXAM_UPCOMING.map((g) => (
              <div key={g.group} style={{ borderTop: '1px solid rgba(255,255,255,.14)', paddingTop: 14 }}>
                <h3 className="h3" style={{ fontSize: 14, marginBottom: 10 }}>{g.group}</h3>
                <div className="pills">{g.items.map((x) => <span key={x} className="pill" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.16)', color: '#E7E8EA', fontSize: 12, padding: '5px 10px' }}>{x}</span>)}</div>
              </div>
            ))}
          </div>
          <p className="small" style={{ marginTop: 20, position: 'relative' }}>Listed exams are not yet open for registration. Dates and eligibility are confirmed individually.</p>
        </div>
      </section>

      <section id="enquire" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <div className="panel">
          <h2 className="h2" style={{ fontSize: 'clamp(24px,2.6vw,32px)' }}>Register your interest</h2>
          <p className="small" style={{ margin: '8px 0 20px' }}>For NEET-UG or any exam above. We'll contact you when a batch opens.</p>
          <EnquiryForm
            kind="competitive"
            groups={[{ fields: [
              { name: 'program', label: 'Exam', required: true, placeholder: 'e.g. NEET-UG' },
              { name: 'exam_year', label: 'Exam year' },
              { name: 'student_name', label: "Student's name", required: true },
              { name: 'level', label: 'Grade or level', required: true },
              { name: 'name', label: 'Parent or your name', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'WhatsApp', type: 'tel' },
              { name: 'country', label: 'Country', required: true },
              { name: 'message', label: 'Current preparation or questions', type: 'textarea' },
            ] }]}
            success={<>Thank you. We'll contact you when a suitable batch opens.</>}
          />
        </div>
      </section>

      <Cta title="Prepare with purpose." primary={['Register for NEET-UG', '/checkout?program=competitive-exams']} secondary={['Ask on WhatsApp', 'https://wa.me/918169872466']} />
    </>
  );
}

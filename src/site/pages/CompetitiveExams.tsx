import { Link } from 'react-router-dom';
import { EXAM_APPROACH, EXAM_UPCOMING } from '../content';
import EnquiryForm from '../EnquiryForm';
import { Art, Cta, Obj, PageHero, SecHead, Steps } from '../ui';

export default function CompetitiveExams() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Competitive Exams']]}
        eyebrow={<><span className="pill" style={{ background: '#1E5A3C', color: '#fff', border: 0, padding: '5px 12px', marginRight: 8, letterSpacing: 0, textTransform: 'none' }}>● Now offered</span>NEET-UG preparation</>}
        title={<>Competitive<br />Examination<br />Preparation</>}
        lead="Prepare with purpose. Think beyond the ordinary. We help students build the subject knowledge and reasoning needed to approach challenging examinations with clarity, confidence and a deeper understanding of their subjects."
        actions={<><Link className="btn btn-dark" to="/checkout?program=competitive-exams">Register for NEET-UG</Link><a className="btn btn-light" href="#enquire">Enquire about an exam</a></>}
        art={<Art bg="linear-gradient(150deg,#DCE8E1,#9BB0A5)" objects={[
          { name: 'dna', style: { left: '12%', top: '10%', width: 110 }, r: -10 },
          { name: 'flask', style: { right: '14%', top: '12%', width: 120 }, r: 8 },
          { name: 'molecule', style: { left: '36%', top: '40%', width: 140 } },
          { name: 'books', style: { left: '8%', bottom: '10%', width: 130 } },
          { name: 'cap', style: { right: '10%', bottom: '12%', width: 120 }, r: 6 },
        ]} />}
      />

      <section className="wrap sec">
        <div className="card" style={{ borderRadius: 36, padding: 'clamp(28px,5vw,56px)' }}>
          <p className="eyebrow">What exams really demand</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
            <span className="pill" style={{ textDecoration: 'line-through', color: '#6B6E74' }}>Memorising information</span>
            <span aria-hidden="true" style={{ fontSize: 22 }}>→</span>
            {['Conceptual clarity', 'Analytical thinking', 'Effective problem-solving', 'Applying knowledge to the unfamiliar'].map((t) => (
              <span key={t} className="pill" style={{ background: '#DCE8E1', borderColor: '#9BB0A5', color: '#0E1A14', fontSize: 15 }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="neet" className="wrap sec">
        <SecHead eyebrow="Currently offered" title="NEET-UG Preparation" text="Focused preparation for students aspiring to pursue medical and allied health sciences." />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div className="card" style={{ flex: '1.4 1 460px' }}>
            <div className="pills" style={{ marginBottom: 22 }}>
              <span className="pill" style={{ background: '#DCE8E1' }}>Biology</span>
              <span className="pill" style={{ background: '#FFF0DE' }}>Chemistry</span>
            </div>
            <h3 className="h3">Our preparation approach</h3>
            <ul className="body" style={{ paddingLeft: 18, display: 'grid', gap: 8, marginTop: 12 }}>
              <li>Conceptual understanding of Biology and Chemistry</li>
              <li>Topic-wise learning and revision</li>
              <li>Understanding important scientific principles</li>
              <li>Application-based questions</li>
              <li>Practice and exam-oriented problem-solving</li>
              <li>Regular revision and progress evaluation</li>
            </ul>
          </div>
          <div style={{ flex: '1 1 300px', display: 'grid', gap: 16 }}>
            {[['Learning format', 'Online live sessions'], ['Batch format', 'Small-group preparation, subject to availability'], ['Registration', 'During announced enrollment windows']].map(([k, v], i) => (
              <div key={k} className={i === 2 ? 'card-dark' : 'card'} style={{ padding: 24 }}>
                <p style={{ margin: 0, fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', color: i === 2 ? '#A3A5AB' : '#6B6E74' }}>{k}</p>
                <p style={{ margin: '6px 0 0', fontSize: 17, fontWeight: 500 }}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Our preparation approach" title={<>Effective preparation<br />begins with understanding</>} text="From first principles to exam-day confidence: each stage builds on the last." />
        <Steps items={EXAM_APPROACH} min={300} />
      </section>

      <section className="wrap sec">
        <div className="card-dark" style={{ borderRadius: 36, padding: 'clamp(28px,5vw,56px)', position: 'relative', overflow: 'hidden' }}>
          <Obj name="globe" style={{ right: 30, top: 24, width: 110 }} />
          <p className="eyebrow" style={{ color: '#A3A5AB' }}>Coming soon</p>
          <h2 className="h2" style={{ color: '#fff', maxWidth: 620 }}>Upcoming programmes across national and international pathways</h2>
          <p className="body" style={{ marginTop: 14, maxWidth: 560 }}>We are working towards introducing more examination preparation programmes. These are among the areas being considered.</p>
          <div className="grid" style={{ ['--min' as string]: '240px', marginTop: 32 }}>
            {EXAM_UPCOMING.map((g) => (
              <div key={g.group} style={{ background: 'rgba(255,255,255,.07)', borderRadius: 22, padding: 22 }}>
                <h3 className="h3" style={{ fontSize: 15, color: '#fff' }}>{g.group}</h3>
                <div className="pills" style={{ marginTop: 10 }}>
                  {g.items.map((x) => <span key={x} className="pill" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.18)', color: '#E7E8EA', fontSize: 12, padding: '6px 12px' }}>{x}</span>)}
                </div>
              </div>
            ))}
          </div>
          <p className="body" style={{ marginTop: 24, fontSize: 13 }}>Availability, subjects, eligibility and batch start dates will be confirmed individually. Listing an examination does not mean registration for its preparation batch is currently open.</p>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="Learning format" title="Formats that fit the examination" text="Batch sizes, schedules, session frequency and duration are announced with each batch. Registration opens periodically; not every programme is open all year round." />
        <div className="pills">
          {['Small-group live online sessions', 'Subject-specific preparation', 'Focused revision batches', 'Topic-wise practice sessions', 'Individual academic support, where available'].map((f) => <span key={f} className="pill" style={{ fontSize: 15, padding: '12px 20px' }}>{f}</span>)}
        </div>
      </section>

      <section id="enquire" className="wrap sec">
        <div className="card" style={{ borderRadius: 36, padding: 'clamp(24px,5vw,56px)' }}>
          <p className="eyebrow">Enquire about an examination</p>
          <h2 className="h2" style={{ marginBottom: 12 }}>Your next academic goal could start here.</h2>
          <p className="body" style={{ marginBottom: 32, maxWidth: 580 }}>Interested in NEET-UG, or an examination not currently offered? Send an enquiry to register your interest.</p>
          <EnquiryForm
            kind="competitive"
            groups={[
              { legend: 'Student details', fields: [
                { name: 'student_name', label: "Student's full name", required: true },
                { name: 'age', label: 'Age', type: 'number' },
                { name: 'level', label: 'Current grade or academic level', required: true },
                { name: 'country', label: 'Country', required: true },
                { name: 'curriculum', label: 'Curriculum, if applicable' },
              ] },
              { legend: 'Examination details', fields: [
                { name: 'program', label: 'Which competitive examination?', required: true, placeholder: 'e.g. NEET-UG' },
                { name: 'subjects', label: 'Which subject or subjects?' },
                { name: 'exam_year', label: 'Which examination year?' },
                { name: 'prep_level', label: 'Current preparation level' },
              ] },
              { legend: 'Contact', fields: [
                { name: 'name', label: 'Parent or student name', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'phone', label: 'WhatsApp number', type: 'tel' },
                { name: 'message', label: 'Anything else?', type: 'textarea' },
              ] },
            ]}
            success={<>Thank you. We have your details and will contact you when a suitable batch opens, or sooner if we have questions.</>}
          />
        </div>
      </section>

      <Cta title="Prepare with purpose." text="Ask us about the next NEET-UG batch." primary={['Enquire now', '#enquire']} secondary={['Ask on WhatsApp', 'https://wa.me/918169872466']} />
    </>
  );
}

import { P11_CHOOSE, P11_EXAMPLES, P11_FEATURES, P11_FORMAT, P11_STEPS, P11_WHO } from '../content';
import EnquiryForm from '../EnquiryForm';
import { Art, Cta, KeyTable, Obj, PageHero, SecHead, Steps } from '../ui';

export default function Personalized() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['Programs', '/programs'], ['Personalized 1:1']]}
        eyebrow="1:1 · Live online · Grade 4 → University"
        title={<>Personalized<br />1:1 STEM Learning</>}
        lead="Your curiosity. Your goals. Your learning journey. There is no predefined syllabus, fixed subject combination or compulsory grade-based structure: learners decide what they want to learn, and we build an individual plan around it."
        actions={<><a className="btn btn-dark" href="#enquire">Tell us what you want to learn</a><a className="btn btn-light" href="#how">How it works</a></>}
        art={<Art bg="radial-gradient(circle at 50% 60%,#3A3350,#1F1D28)" objects={[
          { name: 'molecule', style: { left: '10%', top: '12%', width: 120 } },
          { name: 'bulb', style: { right: '12%', top: '10%', width: 110 }, r: 6 },
          { name: 'globe', style: { left: '36%', top: '36%', width: 150 } },
          { name: 'pencil', style: { left: '10%', bottom: '12%', width: 110 }, r: -14 },
          { name: 'pi', style: { right: '12%', bottom: '12%', width: 96 }, r: 8 },
        ]} />}
      />

      <section className="wrap sec">
        <SecHead eyebrow="About the programme" title={<>Learning without<br />predefined boundaries</>} text="Every learner has different interests, abilities and academic goals. So why should everyone follow the same learning path?" />
        <div className="grid" style={{ ['--min' as string]: '220px' }}>
          {[['Strengthen', 'Build on existing knowledge and fill the gaps.'], ['Understand', 'Finally make sense of a challenging concept.'], ['Explore', 'Go into advanced topics ahead of your level.'], ['Discover', 'Learn something entirely outside the school curriculum.']].map(([t, d], i) => (
            <div key={t} className={i === 3 ? 'card-dark' : 'card'}>
              <h3 className="h3" style={{ fontSize: 26, letterSpacing: '-0.03em' }}>{t}</h3>
              <p className="body">{d}</p>
            </div>
          ))}
        </div>
        <p style={{ margin: '28px 0 0', fontSize: 'clamp(22px,2.4vw,30px)', fontWeight: 500, letterSpacing: '-0.02em' }}>You decide what you want to learn. <span style={{ color: '#5B3FD9' }}>We design how you learn it.</span></p>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="What would you like to learn?" title={<>No fixed subjects.<br />No predefined syllabus.</>} text="Request what you want to learn, and we will work out the best way to structure your learning journey." />
        <div className="grid" style={{ ['--min' as string]: '260px' }}>
          {P11_CHOOSE.map(([t, d]) => (
            <div key={t} className="card" style={{ padding: 24 }}>
              <h3 className="h3" style={{ fontSize: 17 }}>{t}</h3>
              <p className="body">{d}</p>
            </div>
          ))}
        </div>
        <p className="eyebrow" style={{ marginTop: 36 }}>For example, students have asked about</p>
        <div className="pills">{P11_EXAMPLES.map((e) => <span key={e} className="pill">{e}</span>)}</div>
      </section>

      <section className="wrap sec" style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <div className="card-dark" style={{ flex: '1 1 420px', borderRadius: 36, padding: 40, position: 'relative', overflow: 'hidden' }}>
          <Obj name="cap" style={{ right: 24, top: 20, width: 100 }} r={8} />
          <p className="eyebrow" style={{ color: '#A3A5AB' }}>Who is this for?</p>
          <h2 className="h2" style={{ color: '#fff', maxWidth: 380 }}>Learners who want learning on their terms</h2>
          <ul style={{ margin: '28px 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
            {P11_WHO.map((w) => <li key={w} style={{ fontSize: 15, color: '#E7E8EA', display: 'flex', gap: 10 }}><span aria-hidden="true" style={{ color: '#9BB0A5' }}>●</span>{w}</li>)}
          </ul>
        </div>
        <div className="card" style={{ flex: '1 1 420px', borderRadius: 36, padding: 40 }}>
          <p className="eyebrow">Academic level</p>
          <h2 className="h2" style={{ fontSize: 'clamp(28px,3vw,40px)' }}>From Grade 4 to university</h2>
          <p className="body" style={{ marginTop: 12 }}>Depending on the subject.</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 170, marginTop: 30 }}>
            {['Grade 4', 'Grade 6', 'Grade 8', 'Grade 10', 'Grade 12', 'University'].map((g, i) => (
              <div key={g} style={{ flex: 1, height: `${30 + i * 14}%`, borderRadius: 14, background: i === 5 ? '#5B3FD9' : `rgba(91,63,217,${0.12 + i * 0.1})`, display: 'flex', alignItems: 'flex-end', padding: 8, fontSize: 11, fontWeight: 500, color: i >= 4 ? '#fff' : '#33208F' }}>{g}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow="What makes it personalized" title={<>Every learning plan is<br />built around one learner</>} />
        <Steps items={P11_FEATURES} min={300} />
      </section>

      <section id="how" className="wrap sec">
        <div className="card-dark" style={{ borderRadius: 36, padding: 'clamp(28px,5vw,56px)' }}>
          <h2 className="h2" style={{ color: '#fff', marginBottom: 32 }}>Five simple steps from curiosity to confidence</h2>
          <Steps items={P11_STEPS} min={200} dark />
        </div>
      </section>

      <section className="wrap sec" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
        <div className="card" style={{ flex: '1 1 420px' }}>
          <h2 className="h3" style={{ fontSize: 26, marginBottom: 12 }}>Flexible by design</h2>
          <KeyTable rows={P11_FORMAT} />
        </div>
        <div className="note" style={{ flex: '1 1 320px', background: 'rgba(255,255,255,.5)' }}>
          <strong style={{ color: '#111214' }}>Not a conventional tuition package.</strong> The student decides what they want to learn. STEMbridge develops the structure, resources and teaching approach required to support that goal.
        </div>
      </section>

      <section id="enquire" className="wrap sec">
        <div className="card" style={{ borderRadius: 36, padding: 'clamp(24px,5vw,56px)' }}>
          <p className="eyebrow">Enquire about personalized learning</p>
          <h2 className="h2" style={{ marginBottom: 12 }}>Tell us what you want to learn.</h2>
          <p className="body" style={{ marginBottom: 32, maxWidth: 560 }}>Once we receive your enquiry, we will review it and contact you to discuss the next steps.</p>
          <EnquiryForm
            kind="personalized"
            program="Personalized 1:1 Learning"
            groups={[
              { legend: 'Student information', fields: [
                { name: 'student_name', label: "Student's full name", required: true },
                { name: 'age', label: 'Age', type: 'number' },
                { name: 'level', label: 'Current grade or academic level', required: true },
                { name: 'country', label: 'Country', required: true },
                { name: 'curriculum', label: 'Curriculum, if applicable' },
              ] },
              { legend: 'Learning interests', fields: [
                { name: 'subjects', label: 'Which subject or subjects would you like to learn?', required: true, full: true },
                { name: 'topics', label: 'Which specific topics or concepts are you interested in?', type: 'textarea' },
                { name: 'in_curriculum', label: 'Are these topics part of your current curriculum?', type: 'select', options: ['Part of my curriculum', 'Outside my curriculum', 'Both', 'Not sure'] },
                { name: 'goal', label: 'What would you particularly like to understand or improve?', type: 'textarea' },
                { name: 'objectives', label: 'Learning objectives', type: 'checks', options: ['Academic improvement', 'Conceptual understanding', 'Advanced learning', 'Examination preparation', 'Exploration of new subjects', 'Personal academic interest', 'Other'] },
              ] },
              { legend: 'Learning preferences', fields: [
                { name: 'frequency', label: 'Preferred session frequency' },
                { name: 'duration', label: 'Preferred session duration' },
                { name: 'days', label: 'Preferred days' },
                { name: 'time', label: 'Preferred time' },
                { name: 'time_zone', label: 'Time zone' },
                { name: 'expected_length', label: 'Expected duration of learning' },
              ] },
              { legend: 'Additional information', fields: [
                { name: 'message', label: 'Any specific learning requirements, or anything we should know about the learner?', type: 'textarea' },
              ] },
              { legend: 'Contact information', fields: [
                { name: 'name', label: 'Parent/guardian name, or your name', required: true },
                { name: 'email', label: 'Email address', type: 'email', required: true },
                { name: 'phone', label: 'WhatsApp or contact number', type: 'tel', required: true },
                { name: 'contact_method', label: 'Preferred contact method', type: 'select', options: ['Email', 'WhatsApp', 'Phone call'] },
              ] },
            ]}
            submitLabel="Send my learning request"
            success={<>Thank you. STEMbridge will review your request and contact you to discuss the next steps. Enrolment and subject availability are confirmed after that conversation.</>}
          />
        </div>
      </section>

      <Cta title="What are you curious about?" text="Let's build your learning journey around it." primary={['Enquire now', '#enquire']} secondary={['Chat on WhatsApp', 'https://wa.me/918169872466']} />
    </>
  );
}

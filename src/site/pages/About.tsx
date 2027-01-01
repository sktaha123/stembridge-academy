import { Art, Cta, FlowSteps, Monogram, PageHero, SecHead } from '../ui';

const APPROACH: [string, string][] = [
  ['Understanding before memorising', 'Know why a concept works before applying it.'],
  ['Questioning and exploration', 'Ask why, how and what if.'],
  ['Connecting concepts', 'See how subjects and ideas relate.'],
  ['Application', 'Link lessons to real situations.'],
  ['Independent thinking', 'Reason through unfamiliar questions.'],
];

export default function About() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['About']]}
        eyebrow="About STEMbridge"
        title={<>From knowing<br />to understanding</>}
        lead="An online academy for Maths and Science, built to close the gap between knowing information and truly understanding it."
        art={<Art image="about" bg="linear-gradient(160deg,#E8EBF1,#DCE2EC)" objects={[
          { name: 'atom', style: { left: '10%', top: '12%', width: '22%' } },
          { name: 'bulb', style: { right: '12%', top: '12%', width: '20%' } },
          { name: 'books', style: { left: '32%', bottom: '8%', width: '32%' } },
        ]} />}
      />

      <section className="wrap sec split">
        <div style={{ borderTop: '1px solid #D9DAD7', paddingTop: 18 }}>
          <p className="eyebrow">Vision</p>
          <p style={{ margin: 0, fontSize: 'clamp(18px,1.8vw,22px)', lineHeight: 1.45, fontWeight: 500, letterSpacing: '-0.02em' }}>Curious, confident, independent learners who understand the world through scientific and mathematical thinking.</p>
        </div>
        <div style={{ borderTop: '1px solid #D9DAD7', paddingTop: 18 }}>
          <p className="eyebrow">Mission</p>
          <p style={{ margin: 0, fontSize: 'clamp(18px,1.8vw,22px)', lineHeight: 1.45, fontWeight: 500, letterSpacing: '-0.02em' }}>Make STEM education meaningful, accessible and conceptually strong, with structure and individual guidance.</p>
        </div>
      </section>

      <section className="wrap sec">
        <SecHead title="Five principles" />
        <FlowSteps items={APPROACH} />
      </section>

      <section id="founder" className="wrap sec" style={{ scrollMarginTop: 80 }}>
        <div className="story">
          <div className="story-side">
            <Monogram initials="MS" height="clamp(260px,28vw,360px)" />
            <p className="eyebrow" style={{ marginTop: 20 }}>A little about me</p>
            <h2 className="h2" style={{ fontSize: 'clamp(32px,3.6vw,48px)' }}>Hi, I'm Maria!</h2>
            <div className="stats" style={{ marginTop: 16 }}>
              <div><b>9+</b><span>Years teaching</span></div>
              <div><b>PG</b><span>Biochemistry</span></div>
            </div>
            <p className="small" style={{ marginTop: 12 }}>Founder of STEMbridge Academy · Mathematics &amp; Science · Grade 4 to university level</p>
          </div>
          <div className="story-body">
            <h3 className="h3">So, why did I start STEMbridge?</h3>
            <p>After spending over nine years teaching Mathematics and Science, I have had the opportunity to work with students from different age groups, academic backgrounds, curricula and even different parts of the world.</p>
            <p>And somewhere along the way, I started noticing something.</p>
            <p>A student could be in Grade 8 but still struggle with concepts they were supposed to have understood in Grade 5. Another could solve ten questions using a formula but have no idea why that formula worked in the first place.</p>
            <p>I've met students who were capable of so much more but had slowly started believing that they just weren't good at Maths or Science.</p>
            <blockquote>Are we really teaching children to understand, or are we just teaching them to keep up?</blockquote>
            <p>That question stayed with me.</p>
            <p>I didn't want learning to be limited to finishing chapters, remembering definitions or preparing for the next examination. I wanted children to have the time and space to actually explore a concept, question it, connect it with something they already know and figure things out for themselves.</p>
            <p>That's what eventually led me to start STEMbridge Academy.</p>
            <p>My postgraduate studies in Biochemistry have also shaped the way I look at learning. The more I explored science, the more I realised how beautifully Mathematics and Science connect with almost everything around us. And I wanted my students to experience that too.</p>

            <h3 className="h3">What am I trying to build here?</h3>
            <p>I'm not trying to create another place where students simply attend classes and complete their syllabus.</p>
            <p>I want to build learning pathways that start with understanding, rather than assuming every child has the same foundation just because they are in the same grade.</p>
            <p>Whether a student needs to strengthen their basics, explore concepts beyond their school curriculum or prepare for a competitive examination, I want them to know why they are learning something, not just what they need to remember.</p>
            <p>Having worked with learners across different countries, I've also realised that children may follow different curricula, but the need for strong fundamentals, curiosity and independent thinking is universal.</p>
            <p>My vision is quite simple: I want children to stop being afraid of asking questions, stop doubting their ability to understand difficult subjects, and start enjoying the process of figuring things out.</p>
            <p>I don't expect every child to become a scientist or mathematician.</p>
            <p>But I do want every child who learns with me to walk away thinking a little differently, questioning a little more and understanding a little deeper.</p>
            <p>And that's the kind of learning space I'm working towards with STEMbridge.</p>
            <p className="sign">Understand Deeply. Perform Naturally.<br /><span>— Maria Shaikh</span></p>
          </div>
        </div>
      </section>

      <Cta title="Every great journey begins with curiosity." primary={['Explore programs', '/programs']} secondary={['Enquire now', '/contact']} />
    </>
  );
}

import { Art, Cta, PageHero } from '../ui';

export default function About() {
  return (
    <>
      <PageHero
        crumb={[['Home', '/'], ['About Maria']]}
        eyebrow="A little about me"
        title={<>Hi, I'm<br />Maria!</>}
        lead="Founder of STEMbridge Academy and a postgraduate in Biochemistry, with 9+ years of teaching Mathematics and Science from Grade 4 to university level."
        art={<Art image="about" bg="linear-gradient(160deg,#E8EBF1,#DCE2EC)" objects={[
          { name: 'atom', style: { left: '10%', top: '12%', width: '22%' } },
          { name: 'bulb', style: { right: '12%', top: '12%', width: '20%' } },
          { name: 'books', style: { left: '32%', bottom: '8%', width: '32%' } },
        ]} />}
      />



      <section id="founder" className="wrap sec" style={{ scrollMarginTop: 80 }}>
        <div className="story" style={{ gridTemplateColumns: '1fr', justifyItems: 'center' }}>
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

      <Cta title="Learn with Maria." primary={['Explore programs', '/programs']} secondary={['Enquire now', '/contact']} />
    </>
  );
}

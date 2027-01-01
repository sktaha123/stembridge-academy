import { Link } from 'react-router-dom';
import { Art, Cta, Obj, ProgramCards, SecHead, Stats } from '../ui';

const FLOW = ['Understand needs', 'Set objectives', 'Choose a program', 'Live sessions', 'Assess progress', 'Feedback & guidance'];

function InlinePill({ bg, w, children }: { bg: string; w: string; children: React.ReactNode }) {
  return (
    <span aria-hidden="true" style={{ position: 'relative', display: 'inline-block', width: w, height: '.74em', borderRadius: 999, overflow: 'hidden', background: bg, verticalAlign: 'middle', margin: '0 .08em' }}>
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <section className="wrap" style={{ textAlign: 'center', paddingTop: 'clamp(28px,4.4vw,56px)' }}>
        <h1 className="h1" style={{ fontSize: 'clamp(40px,7vw,104px)' }}>
          Building Thinkers,<br />
          <InlinePill bg="linear-gradient(120deg,#FFF4D9,#FFD9A8)" w="1.9em">
            <Obj name="flask" style={{ left: '8%', top: '8%', width: '30%' }} r={-8} />
            <Obj name="atom" style={{ left: '36%', top: '4%', width: '34%' }} delay={0.4} />
            <Obj name="pencil" style={{ left: '66%', top: '10%', width: '30%' }} r={-10} delay={0.8} />
          </InlinePill>
          {' '}Not Just{' '}
          <InlinePill bg="#9BB0A5" w="1.3em">
            <Obj name="molecule" style={{ left: '22%', top: '6%', width: '56%' }} />
          </InlinePill>
          <br />Learners.
        </h1>
        <p className="lead" style={{ margin: '18px auto 0', maxWidth: 460 }}>Live online Maths and Science that teaches the why behind every concept.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 22 }}>
          <a className="btn btn-dark" href="#programs">Explore programs</a>
          <Link className="btn btn-light" to="/contact">Enquire now</Link>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 'clamp(28px,4vw,48px)' }}>
        <div className="home-vis">
          <Art className="tile" bg="linear-gradient(160deg,#F3D7C6,#E9C7D9 45%,#CFC6F2)" style={{ height: 'clamp(220px,26vw,320px)' }} objects={[
            { name: 'dna', style: { left: '6%', top: '12%', width: '13%' } },
            { name: 'cap', style: { left: '22%', bottom: '8%', width: '17%' }, r: -8 },
            { name: 'books', style: { left: '44%', top: '30%', width: '18%' } },
            { name: 'flask', style: { right: '20%', top: '8%', width: '13%' }, r: 8 },
            { name: 'globe', style: { right: '4%', bottom: '10%', width: '14%' } },
            { name: 'pencil', style: { left: '30%', top: '8%', width: '10%' }, r: -24 },
          ]}>
            <span className="sm-hide" style={{ position: 'absolute', left: 16, bottom: 16, display: 'flex', gap: 6, flexWrap: 'wrap', zIndex: 2 }}>
              {['Live & interactive', 'Small batches', 'India + international'].map((t) => <span key={t} className="pill" style={{ background: 'rgba(255,255,255,.8)', border: 0, fontSize: 12 }}>{t}</span>)}
            </span>
          </Art>
          <div className="tile home-dark" style={{ background: '#18191B', color: '#fff', padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 220 }}>
            <Obj name="bulb" style={{ right: 18, top: 16, width: 64 }} />
            <div style={{ display: 'flex' }}>
              {['sp', 'so', 'sb', 'sc'].map((c, i) => <span key={c} className={c} aria-hidden="true" style={{ width: 38, height: 38, marginLeft: i ? -10 : 0, border: '3px solid #18191B' }} />)}
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 'clamp(40px,4.4vw,56px)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1 }}>8+</p>
              <p className="small" style={{ color: '#A3A5AB', marginTop: 6 }}>years teaching Biology, Chemistry, Physics &amp; Maths</p>
            </div>
          </div>
        </div>
        <Stats items={[['Gr 4 → Uni', 'Academic levels'], ['4', 'STEM subjects'], ['60 min', 'Live classes'], ['5', 'Programs']]} />
      </section>

      <section className="wrap sec" style={{ textAlign: 'center' }}>
        <p className="eyebrow">Our philosophy</p>
        <h2 className="h2" style={{ maxWidth: 860, margin: '0 auto', fontSize: 'clamp(28px,4vw,54px)', lineHeight: 1.12 }}>
          Memorising{' '}
          <InlinePill bg="linear-gradient(120deg,#E4E0F8,#CBC2F2)" w="1.5em">
            <Obj name="bulb" style={{ left: '14%', top: '6%', width: '34%' }} />
            <Obj name="books" style={{ left: '52%', top: '14%', width: '36%' }} delay={0.5} />
          </InlinePill>
          {' '}isn't understanding. We teach the <span style={{ color: '#5B3FD9' }}>why</span> behind every concept.
        </h2>
        <div className="pills" style={{ justifyContent: 'center', marginTop: 24 }}>
          {['Question', 'Reason', 'Connect', 'Investigate'].map((t) => <span key={t} className="pill">{t}</span>)}
          <span className="pill tag-dark">Apply</span>
        </div>
      </section>

      <section id="programs" className="wrap sec" style={{ scrollMarginTop: 16 }}>
        <SecHead title={<>Programs built<br />around understanding</>} action={<Link className="btn btn-light" to="/programs">Compare programs</Link>} />
        <ProgramCards />
      </section>

      <section className="wrap sec">
        <div className="band on-dark" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))', gap: 'clamp(20px,4vw,48px)', alignItems: 'center' }}>
          <span className="deco-sm"><Obj name="atom" style={{ right: -20, top: -20, width: 110 }} /></span>
          <div>
            <h2 className="h2">How learning works</h2>
            <p className="small" style={{ marginTop: 10 }}>Six steps, adapted to each program.</p>
          </div>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(170px,100%),1fr))', gap: 8, position: 'relative' }}>
            {FLOW.map((t, i) => (
              <li key={t} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '14px 16px', borderRadius: 16, background: i === 5 ? '#fff' : 'rgba(255,255,255,.07)', color: i === 5 ? '#111214' : '#fff', fontSize: 14, fontWeight: 500 }}>
                <span style={{ fontSize: 12, opacity: 0.55 }}>0{i + 1}</span>{t}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="wrap sec">
        <div className="split" style={{ alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <div className="tile" style={{ height: 'clamp(280px,32vw,400px)', background: 'linear-gradient(160deg,#ECEAF7,#D3CDEF)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3F3486', fontSize: 13 }}>[Photo of Maria Shaikh]</div>
            <Obj name="cap" style={{ right: -8, top: -14, width: 'clamp(70px,8vw,100px)' }} r={10} />
            <div style={{ position: 'absolute', left: 14, bottom: 14, background: 'rgba(255,255,255,.88)', backdropFilter: 'blur(10px)', borderRadius: 18, padding: '12px 16px' }}>
              <p style={{ margin: 0, fontSize: 24, fontWeight: 600, letterSpacing: '-0.03em' }}>8+ years</p>
              <p className="small" style={{ fontSize: 12 }}>teaching Maths and Science</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Meet the founder</p>
            <h2 className="h2" style={{ fontSize: 'clamp(34px,4.4vw,58px)' }}>Maria Shaikh</h2>
            <div className="pills" style={{ margin: '16px 0 18px' }}>
              <span className="pill">Postgraduate in Biochemistry</span>
              <span className="pill">Maths &amp; Science, Grade 4 → University</span>
            </div>
            <p className="lead">Maria founded STEMbridge so students learn to understand, not just memorise.</p>
            <Link className="btn btn-light" style={{ marginTop: 20 }} to="/about">About the academy</Link>
          </div>
        </div>
      </section>

      <Cta title="Every great journey begins with curiosity." primary={['Enquire now', '/contact']} secondary={['Explore programs', '/programs']} />
    </>
  );
}

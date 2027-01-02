import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';

type T = { name: string; initials: string; color: string; paras: string[] };

// Real feedback shared by parents; wording kept as they wrote it.
const ITEMS: T[] = [
  {
    name: "Mujtaba's Mom", initials: 'M', color: '#FFD23F',
    paras: [
      'I have enrolled my son, Mujtaba, in STEMbridge Academy for Maths and Science, and my experience has been really good. The best part is that concepts are taught right from the basics, helping children build a strong foundation and understand subjects better.',
      'The fees are also quite affordable, which is another plus! I feel this teaching approach can be really helpful not only for regular studies but also for future entrance exams and competitive examinations.',
      'I would definitely encourage other parents to explore STEMbridge Academy if they are looking for a good learning platform for their children.',
    ],
  },
  {
    name: "Aarab's Mum", initials: 'A', color: '#7FD3FF',
    paras: [
      'I would like to express my heartfelt gratitude to Mariah for her dedication, patience, and excellent teaching. My son has been attending online classes for Science and Maths at STEMbridge Academy for the past month, and I am truly grateful for her efforts.',
      'The way she explains each concept with clarity, care, and patience makes learning easier and more interesting for him. Her commitment towards her students and her passion for teaching are truly appreciable.',
      'Jazzak Allah Mariah for your valuable guidance, continuous support, and encouragement. Keep up the wonderful work! And May Allah give you continued success and many more achievements.',
    ],
  },
  {
    name: "Anah's Mom", initials: 'A', color: '#FF9DC4',
    paras: [
      'STEMbridge Academy has been a wonderful experience for my child. I have noticed a very positive change in the way she understands concepts and approaches questions, even the difficult ones. The classes are engaging and make challenging topics easier to understand.',
      'My child is now more confident, curious and enthusiastic about learning. What I love most is that after every class, she is so excited to share what she has learned. She comes to me with questions, explains new concepts and even asks me questions about things she has discovered during the lesson!',
      'It makes me so happy to see her developing such a positive attitude towards learning. We are truly delighted with her progress.',
    ],
  },
  {
    name: 'Asmin', initials: 'A', color: '#7BEDBE',
    paras: ['It genuinely makes me so happy to see my child growing in confidence and enjoying their learning. All credit goes to your efforts and guidance too. Wishing you continued success! ❤️'],
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const n = ITEMS.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  const onKey = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); };
  const onStart = (e: TouchEvent) => { touch.current = e.touches[0].clientX; };
  const onEnd = (e: TouchEvent) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  return (
    <section className="wrap sec tst" aria-roledescription="carousel" aria-label="Student feedbacks">
      <p className="eyebrow">Student feedbacks</p>
      <h2 className="h2">In their words</h2>
      <div className="tst-row">
        <div className="tst-card" tabIndex={0} onKeyDown={onKey} onTouchStart={onStart} onTouchEnd={onEnd}>
          <span className="tst-mark" aria-hidden="true">“</span>
          <div className="tst-stack">
            {ITEMS.map((t, k) => (
              <figure key={t.name} className={`tst-slide${k === i ? ' on' : ''}`} aria-hidden={k !== i} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
                <blockquote>{t.paras.map((p, j) => <p key={j}>{p}</p>)}</blockquote>
                <figcaption className="tst-who">
                  <span className="tst-av" style={{ background: t.color }} aria-hidden="true">{t.initials}</span>
                  <strong>{t.name}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="tst-pips">
            {ITEMS.map((t, k) => (
              <button key={t.name} type="button" className={k === i ? 'on' : ''} aria-label={`Show feedback ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
            ))}
          </div>
        </div>
        <div className="tst-nav">
          <button type="button" onClick={() => go(-1)} aria-label="Previous feedback">←</button>
          <button type="button" onClick={() => go(1)} aria-label="Next feedback">→</button>
        </div>
      </div>
    </section>
  );
}

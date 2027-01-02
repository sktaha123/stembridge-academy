import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';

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

const MOBILE = '(max-width: 700px)';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE).matches);
  const [overflow, setOverflow] = useState(false);
  const [h, setH] = useState<number | undefined>();
  const slides = useRef<(HTMLElement | null)[]>([]);
  const quotes = useRef<(HTMLElement | null)[]>([]);
  const touch = useRef<number | null>(null);
  const n = ITEMS.length;
  const go = (d: number) => { setOpen(false); setI((v) => (v + d + n) % n); };
  const pick = (k: number) => { setOpen(false); setI(k); };

  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const on = () => setMobile(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // The box takes the height of the feedback on show, and animates between sizes.
  useLayoutEffect(() => {
    const el = slides.current[i];
    const q = quotes.current[i];
    if (!el) return;
    const measure = () => {
      setH(el.offsetHeight);
      setOverflow(!!q && q.scrollHeight > q.clientHeight + 2);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (q) ro.observe(q);
    return () => ro.disconnect();
  }, [i, open, mobile]);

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
          <div className="tst-stack" style={{ height: h }}>
            {ITEMS.map((t, k) => {
              const clamp = mobile && k === i && !open;
              return (
                <figure key={t.name} ref={(el) => { slides.current[k] = el; }} className={`tst-slide${k === i ? ' on' : ''}`} aria-hidden={k !== i} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
                  <blockquote ref={(el) => { quotes.current[k] = el; }} className={clamp ? 'clamp' : ''}>{t.paras.map((p, j) => <p key={j}>{p}</p>)}</blockquote>
                  {mobile && k === i && (overflow || open) && (
                    <button type="button" className="tst-more" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Read less' : 'Read more'}</button>
                  )}
                  <figcaption className="tst-who">
                    <span className="tst-av" style={{ background: t.color }} aria-hidden="true">{t.initials}</span>
                    <strong>{t.name}</strong>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <div className="tst-pips">
            {ITEMS.map((t, k) => (
              <button key={t.name} type="button" className={k === i ? 'on' : ''} aria-label={`Show feedback ${k + 1}`} aria-current={k === i} onClick={() => pick(k)} />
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

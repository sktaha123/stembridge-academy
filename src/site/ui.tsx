import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Obj, Ball } from './Obj';
import type { ObjectName } from './objects';
import { PROGRAMS } from './content';
import { Marks, NoiseBg } from './Brand';
import { hash, toneBase, toneFromBg, type Tone } from './noise';
import { hasImage, imageUrl } from './images';

export type Placed = { name: ObjectName; style: CSSProperties; r?: number; delay?: number };

const go = (to: string, label: ReactNode, cls: string) =>
  to.startsWith('http') ? <a className={cls} href={to} target="_blank" rel="noreferrer">{label}</a>
    : to.startsWith('#') ? <a className={cls} href={to}>{label}</a>
    : <Link className={cls} to={to}>{label}</Link>;

export function Crumb({ items }: { items: [string, string?][] }) {
  return (
    <p className="crumb">
      {items.map(([label, to], i) => (
        <span key={label}>
          {i > 0 && ' / '}
          {to ? <Link to={to}>{label}</Link> : <span style={{ color: '#0F1729' }}>{label}</span>}
        </span>
      ))}
    </p>
  );
}

export function Art({ bg, objects, children, className = 'art', style, caption, tone, image }: { bg: string; objects: Placed[]; children?: ReactNode; className?: string; style?: CSSProperties; caption?: string; tone?: Tone; image?: string }) {
  const t = tone ?? toneFromBg(bg);
  const dark = t === 'dark' || t === 'ink';
  const photo = hasImage(image);
  return (
    <div className={className} aria-hidden="true" data-px={className === 'art' ? '0.05' : undefined} style={{ background: toneBase(t), ...style }}>
      {photo ? <img className="photo" src={imageUrl(image!)} alt="" loading="lazy" decoding="async" /> : <NoiseBg tone={t} seed={hash(bg + objects.map((o) => o.name).join())} />}
      <Marks color={dark || photo ? 'rgba(255,255,255,.55)' : undefined} />
      {!photo && objects.map((o, i) => <Obj key={i} name={o.name} style={o.style} r={o.r} delay={o.delay ?? i * 0.4} />)}
      {(caption ?? (className === 'art' ? 'FIG. 01' : undefined)) && <span className="fig" style={dark ? { color: 'rgba(255,255,255,.7)' } : undefined}>{caption ?? 'FIG. 01'}</span>}
      {children}
    </div>
  );
}

export function PageHero({ crumb, eyebrow, title, lead, actions, art, stats }: {
  crumb: [string, string?][];
  eyebrow?: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  actions?: [string, string][];
  art: ReactNode;
  stats?: [ReactNode, string][];
}) {
  return (
    <section className="wrap">
      <Crumb items={crumb} />
      <div className="hero">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="h1">{title}</h1>
          <p className="lead" style={{ marginTop: 18 }}>{lead}</p>
          {actions && (
            <div className="actions">
              {actions.map(([label, to], i) => <span key={label}>{go(to, label, i === 0 ? 'btn btn-dark' : 'btn btn-light')}</span>)}
            </div>
          )}
        </div>
        {art}
      </div>
      {stats && <Stats items={stats} />}
    </section>
  );
}

export function Stats({ items }: { items: [ReactNode, string][] }) {
  return (
    <div className="stats">
      {items.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
    </div>
  );
}

export function SecHead({ eyebrow, title, text, action }: { eyebrow?: string; title: ReactNode; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="sec-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="h2">{title}</h2>
      </div>
      {text && <p className="body">{text}</p>}
      {action}
    </div>
  );
}

/** Open list: hairline-separated rows with a number or a small 3D object. */
export function Rows({ items, min = 300, icons }: { items: readonly (readonly [string, string] | readonly string[])[]; min?: number; icons?: readonly ObjectName[] }) {
  return (
    <div className="rows" style={{ ['--min' as string]: `${min}px` }}>
      {items.map((it, i) => (
        <div key={it[0]} className="row">
          {icons ? <span className="ic"><Obj name={icons[i % icons.length]} style={{ inset: 0, width: 36 }} float={false} /></span> : <span className="n">{String(i + 1).padStart(2, '0')}</span>}
          <div>
            <h3 className="h3">{it[0]}</h3>
            {it[1] && <p className="body">{it[1]}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Cta({ title, text, primary, secondary }: { title: ReactNode; text?: ReactNode; primary: [string, string]; secondary?: [string, string] }) {
  return (
    <section className="wrap">
      <div className="cta">
        {hasImage('cta') ? <><img className="photo" src={imageUrl('cta')} alt="" loading="lazy" /><span aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg,rgba(14,27,46,.86),rgba(14,27,46,.55))' }} /></> : <NoiseBg tone="dark" seed={hash(String(title))} />}
        <span className="deco">
          <Obj name="pencil" style={{ left: '8%', top: '18%', width: 76 }} r={-10} />
          <Obj name="cap" style={{ right: '8%', top: '14%', width: 96 }} r={8} delay={0.6} />
          <Obj name="books" style={{ left: '6%', bottom: '10%', width: 100 }} delay={1.1} />
          <Obj name="atom" style={{ right: '10%', bottom: '12%', width: 80 }} delay={0.3} />
        </span>
        <h2 className="h2" style={{ position: 'relative', margin: '0 auto', maxWidth: 640, fontSize: 'clamp(30px,4.4vw,56px)' }}>{title}</h2>
        {text && <p className="body" style={{ position: 'relative', maxWidth: 420, margin: '12px auto 0' }}>{text}</p>}
        <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 24 }}>
          {go(primary[1], primary[0], 'btn btn-dark')}
          {secondary && go(secondary[1], secondary[0], 'btn btn-light')}
        </div>
      </div>
    </section>
  );
}

export function KeyGrid({ rows }: { rows: [string, string][] }) {
  return <dl className="keys" style={{ margin: 0 }}>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

export function KeyTable({ rows }: { rows: [string, string][] }) {
  return (
    <table className="tbl">
      <tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
    </table>
  );
}

const TONE: Record<string, Tone> = { foundation: 'peach', advanced: 'lavender', personalized: 'dark', 'competitive-exams': 'sage', 'academic-counselling': 'rose' };

const CARD_ART: Record<string, [ObjectName, string, string, number?][]> = {
  foundation: [['pencil', '12%', '22%', -20], ['books', '40%', '40%'], ['globe', '68%', '14%']],
  advanced: [['dna', '12%', '20%'], ['flask', '42%', '34%', 8], ['atom', '68%', '16%']],
  personalized: [['molecule', '12%', '24%'], ['bulb', '42%', '30%'], ['pi', '70%', '40%', 8]],
  'competitive-exams': [['dna', '14%', '26%'], ['flask', '44%', '20%', -6], ['cap', '68%', '40%']],
  'academic-counselling': [['bulb', '24%', '26%'], ['books', '54%', '38%']],
};

export function ProgramCards({ only }: { only?: string[] }) {
  const list = only ? PROGRAMS.filter((p) => only.includes(p.slug)) : PROGRAMS;
  return (
    <div className="pgrid">
      {list.map((p) => (
        <Link key={p.slug} to={`/programs/${p.slug}`} className="pcard lift">
          <div className="tile" style={{ background: toneBase(TONE[p.slug]) }} aria-hidden="true">
            {hasImage(`program-${p.slug}`) ? <img className="photo" src={imageUrl(`program-${p.slug}`)} alt="" loading="lazy" decoding="async" /> : <NoiseBg tone={TONE[p.slug]} seed={hash(p.slug)} />}
            {!hasImage(`program-${p.slug}`) && CARD_ART[p.slug].map(([n, left, top, r], i) => <Obj key={i} name={n} style={{ left, top, width: 'clamp(64px,7vw,88px)' }} r={r} delay={i * 0.5} />)}
            <span className="tag" style={p.slug === 'personalized' ? { background: 'rgba(255,255,255,.14)', color: '#fff' } : undefined}>{p.tag}</span>
            <span className="fig" style={p.slug === 'personalized' ? { color: 'rgba(255,255,255,.7)' } : undefined}>FIG. {String(PROGRAMS.indexOf(p) + 1).padStart(2, '0')}</span>
          </div>
          <div>
            <h3>{p.name}</h3>
            <p className="body">{p.short}</p>
            <p className="meta"><span>{p.meta}</span><b>Explore →</b></p>
          </div>
        </Link>
      ))}
      {!only && (
        <Link to="/contact" className="pcard more lift">
          <h3>Not sure which fits?</h3>
          <p className="body">Tell us about the learner and we'll suggest the right start.</p>
          <span className="btn btn-dark" style={{ alignSelf: 'flex-start', marginTop: 6 }}>Talk to us</span>
        </Link>
      )}
    </div>
  );
}

export { Obj, Ball };

/** Connected steps: a rail fills as the section scrolls past; vertical on phones. */
export function FlowSteps({ items, dark }: { items: readonly (readonly [string, string] | readonly string[])[]; dark?: boolean }) {
  return (
    <ol className={`flow${dark ? ' flow-dark' : ''}`} data-rail="" style={{ ['--n' as string]: items.length }}>
      <span className="flow-rail" aria-hidden="true"><span /></span>
      {items.map((it, i) => (
        <li key={it[0]} data-step="">
          <span className="flow-dot" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="h3">{it[0]}</h3>
          {it[1] && <p className="small">{it[1]}</p>}
        </li>
      ))}
    </ol>
  );
}

/** Slow infinite ticker of words. */
export function Marquee({ items }: { items: string[] }) {
  const row = items.map((t, i) => <span key={i} className="mq-item">{t}<i aria-hidden="true">✦</i></span>);
  return (
    <div className="marquee" aria-label={items.join(', ')}>
      <div className="mq-track" aria-hidden="true">{row}{row}</div>
    </div>
  );
}

/** Where each program sits on the academic ladder. */
const LEVELS = ['Gr 4', 'Gr 5', 'Gr 6', 'Gr 7', 'Std 8', 'Std 9', 'Std 10', 'Std 11', 'Std 12', 'University'];
const SPANS: { name: string; to: string; from: number; end: number; note: string; c: string }[] = [
  { name: 'Foundation', to: '/programs/foundation', from: 0, end: 3, note: 'Science · Maths', c: '#C9D5F2' },
  { name: 'Advanced', to: '/programs/advanced', from: 4, end: 8, note: 'Bio · Chem · Phy · Maths', c: '#93ABE6' },
  { name: 'NEET-UG', to: '/programs/competitive-exams', from: 7, end: 8, note: 'Bio · Chem', c: '#2A56F5' },
  { name: 'Personalized 1:1', to: '/programs/personalized', from: 0, end: 9, note: 'Any STEM topic', c: '#0E1B2E' },
];
export function LevelChart() {
  return (
    <div className="lvl panel" data-rail="">
      <div className="lvl-axis" aria-hidden="true">{LEVELS.map((l) => <span key={l}>{l}</span>)}</div>
      {SPANS.map((s, i) => (
        <Link key={s.name} to={s.to} className="lvl-row" style={{ ['--i' as string]: i }}>
          <span className="lvl-name"><b>{s.name}</b><span className="small">{s.note}</span></span>
          <span className="lvl-track">
            <span className="lvl-bar" style={{ left: `${(s.from / LEVELS.length) * 100}%`, width: `${((s.end - s.from + 1) / LEVELS.length) * 100}%`, background: s.c, color: i >= 2 ? '#fff' : '#0F1729' }}>
              {LEVELS[s.from]} – {LEVELS[s.end]}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Designed placeholder until the founder's photo is supplied. */
export function Monogram({ initials, height }: { initials: string; height: string }) {
  return (
    <div className="tile" aria-label="Photo coming soon" style={{ height, background: '#0E1B2E' }}>
      <NoiseBg tone="dark" seed={7} />
      <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'clamp(80px,12vw,160px)', fontWeight: 300, letterSpacing: '-0.06em', color: 'rgba(255,255,255,.92)' }}>{initials}</span>
      <Marks color="rgba(255,255,255,.4)" />
    </div>
  );
}

/** Five-month journey: weekly practice ticks, a test at each month's end, fills on scroll. */
export function Journey({ start, final, months = 5 }: { start?: string; final: string; months?: number }) {
  return (
    <div className="jr panel" data-rail="">
      <div className="jr-legend small">
        {start && <span><i className="jr-k start" />{start}</span>}
        <span><i className="jr-k tick" />Weekly practice</span>
        <span><i className="jr-k test" />Monthly test</span>
        <span><i className="jr-k final" />{final}</span>
      </div>
      <div className="jr-track" style={{ ['--m' as string]: months }}>
        <span className="jr-fill" aria-hidden="true" />
        {start && <span className="jr-start" title={start} />}
        {Array.from({ length: months }, (_, i) => (
          <div key={i} className="jr-month">
            <span className="jr-ticks" aria-hidden="true">{[0, 1, 2, 3].map((t) => <i key={t} />)}</span>
            <span className={i === months - 1 ? 'jr-final' : 'jr-test'} title={i === months - 1 ? final : 'Monthly test'} />
            <span className="jr-label">Month {i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

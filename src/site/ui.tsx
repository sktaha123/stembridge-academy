import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Obj, Ball } from './Obj';
import type { ObjectName } from './objects';

export type Placed = { name: ObjectName; style: React.CSSProperties; r?: number; delay?: number };

export function Crumb({ items }: { items: [string, string?][] }) {
  return (
    <p className="crumb">
      {items.map(([label, to], i) => (
        <span key={label}>
          {i > 0 && ' / '}
          {to ? <Link to={to}>{label}</Link> : <span style={{ color: '#111214' }}>{label}</span>}
        </span>
      ))}
    </p>
  );
}

export function Art({ bg, objects, children, height = 420 }: { bg: string; objects: Placed[]; children?: ReactNode; height?: number }) {
  return (
    <div className="art" aria-hidden="true" style={{ background: bg, height }}>
      {objects.map((o, i) => <Obj key={i} name={o.name} style={o.style} r={o.r} delay={o.delay ?? i * 0.4} />)}
      {children}
    </div>
  );
}

export function PageHero({ crumb, eyebrow, title, lead, actions, art }: {
  crumb: [string, string?][];
  eyebrow?: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  actions?: ReactNode;
  art: ReactNode;
}) {
  return (
    <section className="wrap">
      <Crumb items={crumb} />
      <div className="hero">
        <div className="txt">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="h1">{title}</h1>
          <p className="lead" style={{ marginTop: 24 }}>{lead}</p>
          {actions && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 30 }}>{actions}</div>}
        </div>
        {art}
      </div>
    </section>
  );
}

export function Cta({ eyebrow, title, text, primary, secondary }: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  primary: [string, string];
  secondary?: [string, string];
}) {
  const ext = (to: string) => to.startsWith('http');
  const link = (to: string, label: string, cls: string) =>
    ext(to) ? <a className={cls} href={to} target="_blank" rel="noreferrer">{label}</a> : <Link className={cls} to={to}>{label}</Link>;
  return (
    <section className="wrap">
      <div className="cta">
        <Obj name="pencil" style={{ left: '12%', top: 60, width: 90 }} r={-10} />
        <Obj name="cap" style={{ right: '10%', top: 50, width: 110 }} r={8} delay={0.6} />
        <Obj name="books" style={{ left: '7%', bottom: 40, width: 120 }} delay={1.1} />
        <Obj name="atom" style={{ right: '14%', bottom: 50, width: 90 }} delay={0.3} />
        {eyebrow && <p className="eyebrow" style={{ position: 'relative' }}>{eyebrow}</p>}
        <h2 className="h2" style={{ position: 'relative', margin: '0 auto', maxWidth: 760, fontSize: 'clamp(36px,5vw,72px)' }}>{title}</h2>
        {text && <p className="body" style={{ position: 'relative', maxWidth: 460, margin: '20px auto 0', fontSize: 15 }}>{text}</p>}
        <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 32 }}>
          {link(primary[1], primary[0], 'btn btn-dark')}
          {secondary && link(secondary[1], secondary[0], 'btn btn-light')}
        </div>
      </div>
    </section>
  );
}

export function SecHead({ eyebrow, title, text, action }: { eyebrow?: string; title: ReactNode; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="sec-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="h2">{title}</h2>
      </div>
      {text && <p className="body" style={{ maxWidth: 360 }}>{text}</p>}
      {action}
    </div>
  );
}

const TONES = ['#FFF0DE', '#E6E1FB', '#DCE8E1', '#F5E6F0', '#E3ECF8', '#F3EEDC'];
const INKS = ['#7A3E00', '#3F2A9E', '#1E5A3C', '#7A2457', '#1F4B85', '#6B5200'];

/** Numbered cards, e.g. steps or principles. */
export function Steps({ items, min = 240, dark }: { items: (readonly [string, string] | string[])[]; min?: number; dark?: boolean }) {
  return (
    <ol className="grid" style={{ ['--min' as string]: `${min}px`, listStyle: 'none', margin: 0, padding: 0 }}>
      {items.map(([t, d], i) => (
        <li key={t} className={dark ? 'card-dark' : 'card'} style={dark ? { background: 'rgba(255,255,255,.07)' } : undefined}>
          <span className="num" style={dark ? { background: 'rgba(255,255,255,.1)', color: '#fff' } : { background: TONES[i % 6], color: INKS[i % 6] }}>{i + 1}</span>
          <h3 className="h3" style={{ marginTop: 18 }}>{t}</h3>
          <p className="body">{d}</p>
        </li>
      ))}
    </ol>
  );
}

/** Cards with a small 3D object. */
export function IconCards({ items, min = 300 }: { items: readonly (readonly [string, string, ObjectName])[]; min?: number }) {
  return (
    <div className="grid" style={{ ['--min' as string]: `${min}px` }}>
      {items.map(([t, d, o]) => (
        <div key={t} className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <span style={{ position: 'relative', width: 48, height: 48, flex: '0 0 auto' }}>
            <Obj name={o} style={{ inset: 0, width: 48 }} float={false} />
          </span>
          <div>
            <h3 className="h3" style={{ fontSize: 17 }}>{t}</h3>
            <p className="body">{d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function KeyTable({ rows }: { rows: [string, string][] }) {
  return (
    <table className="tbl">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th scope="row" style={{ width: '34%', textTransform: 'none', letterSpacing: 0, fontSize: 13, fontWeight: 500 }}>{k}</th>
            <td>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export { Obj, Ball };

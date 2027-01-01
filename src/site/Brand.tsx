import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { brandArt, type Tone } from './noise';

/** STEMbridge mark: an arch (bridge) over two pillars with an orbiting dot. */
export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" style={{ flex: '0 0 auto' }}>
      <defs>
        <linearGradient id="sbm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7B5CFF" /><stop offset="1" stopColor="#FF7A2F" /></linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="#0E1B2E" />
      <path d="M7 24V17a9 9 0 0 1 18 0v7" fill="none" stroke="url(#sbm)" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M7 24h18" stroke="#fff" strokeOpacity=".35" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="16" cy="8.2" r="2.4" fill="#FFD54A" />
    </svg>
  );
}

export function Logo({ size = 24 }: { size?: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: size, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1 }}>
      <BrandMark size={Math.round(size * 1.2)} />
      <span>STEM<span style={{ fontWeight: 400 }}>bridge</span></span>
    </span>
  );
}

/** Procedural background (colour field + contours + grain) filling its parent. */
export function NoiseBg({ tone, seed, style }: { tone: Tone; seed: number; style?: CSSProperties }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    // Render after paint so the page shows immediately.
    const id = requestAnimationFrame(() => setUrl(brandArt(tone, seed)));
    return () => cancelAnimationFrame(id);
  }, [tone, seed]);
  const s = useMemo<CSSProperties>(() => ({
    position: 'absolute', inset: 0, backgroundImage: url ? `url(${url})` : undefined, backgroundSize: 'cover', backgroundPosition: 'center',
    opacity: url ? 1 : 0, transition: 'opacity .5s ease', ...style,
  }), [url, style]);
  return <span aria-hidden="true" style={s} />;
}

/** Registration marks in the corners, like a printed plate. */
export function Marks({ color = 'rgba(17,18,20,.35)' }: { color?: string }) {
  const m = (pos: CSSProperties) => (
    <span aria-hidden="true" style={{ position: 'absolute', width: 10, height: 10, ...pos }}>
      <span style={{ position: 'absolute', left: 4, top: 0, width: 1, height: 10, background: color }} />
      <span style={{ position: 'absolute', top: 4, left: 0, height: 1, width: 10, background: color }} />
    </span>
  );
  return <>{m({ left: 12, top: 12 })}{m({ right: 12, top: 12 })}{m({ left: 12, bottom: 12 })}{m({ right: 12, bottom: 12 })}</>;
}

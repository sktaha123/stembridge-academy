import type { CSSProperties } from 'react';
import type { Tone } from './noise';

/** STEMbridge icon: "Sb" with the yellow bridge arch over the b, on ink. Used for the app icon and favicon. */
export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={{ flex: '0 0 auto' }}>
      <rect width="64" height="64" rx="16" fill="#101828" />
      <g transform="translate(12.86 45) scale(0.03)" fill="#fff"><path d="M336 19Q237 19 169.0 -12.5Q101 -44 66.0 -98.5Q31 -153 31 -224H190Q190 -196 205.5 -172.0Q221 -148 253.0 -133.5Q285 -119 336 -119Q382 -119 413.0 -131.0Q444 -143 460.0 -164.5Q476 -186 476 -214Q476 -249 446.0 -269.5Q416 -290 349 -296L294 -301Q185 -310 120.0 -369.0Q55 -428 55 -525Q55 -595 88.5 -646.0Q122 -697 182.0 -724.5Q242 -752 324 -752Q410 -752 471.5 -722.5Q533 -693 566.0 -639.5Q599 -586 599 -514H439Q439 -541 426.0 -563.5Q413 -586 387.5 -600.0Q362 -614 324 -614Q288 -614 263.5 -602.0Q239 -590 227.0 -569.5Q215 -549 215 -525Q215 -494 237.0 -471.0Q259 -448 309 -444L365 -439Q445 -432 506.0 -404.5Q567 -377 601.5 -329.5Q636 -282 636 -214Q636 -144 599.5 -91.5Q563 -39 496.0 -10.0Q429 19 336 19Z" /><path d="M1001 18Q935 18 883.5 -11.0Q832 -40 802.0 -95.5Q772 -151 769 -229H795V0H719V-730H815V-375L781 -302Q785 -389 816.0 -444.0Q847 -499 897.5 -525.5Q948 -552 1009 -552Q1066 -552 1113.0 -530.5Q1160 -509 1194.0 -471.5Q1228 -434 1246.0 -384.5Q1264 -335 1264 -278V-260Q1264 -203 1245.5 -153.0Q1227 -103 1192.0 -64.5Q1157 -26 1108.5 -4.0Q1060 18 1001 18ZM990 -66Q1044 -66 1084.0 -92.0Q1124 -118 1146.0 -163.5Q1168 -209 1168 -269Q1168 -329 1145.5 -374.0Q1123 -419 1083.0 -443.5Q1043 -468 990 -468Q942 -468 901.0 -446.5Q860 -425 835.5 -384.5Q811 -344 811 -287V-241Q811 -186 836.0 -147.0Q861 -108 902.0 -87.0Q943 -66 990 -66Z" /></g>
      <path d="M33 20C38 14 48 14 52 20" fill="none" stroke="#FFD23F" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/** STEMbridge wordmark: bold STEM, regular bridge, a yellow arch over "bridge", and "with Maria" in grey handwriting underneath. */
export function Logo({ size = 24, tagline = true }: { size?: number; tagline?: boolean }) {
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', lineHeight: 1, color: 'inherit' }}>
    <span style={{ display: 'inline-flex', alignItems: 'flex-end', fontSize: size, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 1, paddingTop: '0.38em', color: 'inherit' }}>
      STEM
      <span style={{ fontWeight: 400, position: 'relative' }}>
        bridge
        <svg aria-hidden="true" viewBox="0 0 100 22" preserveAspectRatio="none" style={{ position: 'absolute', left: '-2%', top: '-0.36em', width: '104%', height: '0.46em', overflow: 'visible' }}>
          <path d="M3 20C25 2 75 2 97 20" fill="none" stroke="#FFD23F" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: Math.max(2.5, size * 0.14) }} />
        </svg>
      </span>
    </span>
    {tagline && <span className="logo-tag" style={{ alignSelf: 'flex-end', fontFamily: "'Caveat', cursive", fontWeight: 700, fontSize: size * 0.55, letterSpacing: 0, lineHeight: 1, marginTop: size * 0.04, marginRight: size * 0.05, color: '#6B7280' }}>with Maria</span>}
    </span>
  );
}

/** Brand artwork (pre-rendered from procedural noise) filling its parent. */
export function NoiseBg({ tone, seed, style }: { tone: Tone; seed: number; style?: CSSProperties }) {
  const t = tone === 'sky' ? 'lavender' : tone;
  return (
    <img src={`/art/${t}-${seed % 3}.webp`} alt="" aria-hidden="true" loading="lazy" decoding="async"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style }} />
  );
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

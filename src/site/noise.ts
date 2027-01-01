// Procedural brand artwork: seeded simplex noise -> colour field + topographic contours + film grain.
// Rendered once per (tone, seed) to a data URL and cached.

function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** 2D simplex noise (Gustavson), seeded. Returns roughly -1..1. */
function makeSimplex(seed: number) {
  const rand = mulberry32(seed);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const G = [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
  const F2 = 0.5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
  return (xin: number, yin: number) => {
    const s = (xin + yin) * F2;
    const i = Math.floor(xin + s), j = Math.floor(yin + s);
    const t = (i + j) * G2;
    const x0 = xin - (i - t), y0 = yin - (j - t);
    const i1 = x0 > y0 ? 1 : 0, j1 = x0 > y0 ? 0 : 1;
    const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;
    const ii = i & 255, jj = j & 255;
    let n = 0;
    const corner = (x: number, y: number, g: number) => {
      let tt = 0.5 - x * x - y * y;
      if (tt < 0) return 0;
      tt *= tt;
      const gr = G[g % 8];
      return tt * tt * (gr[0] * x + gr[1] * y);
    };
    n += corner(x0, y0, perm[ii + perm[jj]]);
    n += corner(x1, y1, perm[ii + i1 + perm[jj + j1]]);
    n += corner(x2, y2, perm[ii + 1 + perm[jj + 1]]);
    return 70 * n;
  };
}

export type Tone = 'peach' | 'lavender' | 'sage' | 'rose' | 'dark' | 'sky' | 'ink';

const PALETTES: Record<Tone, { base: string; blobs: string[]; line: string; lineAlpha: number; grain: number }> = {
  peach: { base: '#ECE7DD', blobs: ['#E3DBCB', '#F4F1EA', '#DCE2EC', '#E9E3D6'], line: '14,27,46', lineAlpha: 0.13, grain: 16 },
  lavender: { base: '#DFE6F4', blobs: ['#CCD7F1', '#F0F3FA', '#BCCBEE', '#E5E9F2'], line: '14,27,46', lineAlpha: 0.12, grain: 16 },
  sage: { base: '#E1E6E6', blobs: ['#D0D9DA', '#F0F2F1', '#C6D2D6', '#E4E7E2'], line: '14,27,46', lineAlpha: 0.12, grain: 16 },
  rose: { base: '#EAE5E0', blobs: ['#E0D7CF', '#F4F1EC', '#D9DCE4', '#E7E1DA'], line: '14,27,46', lineAlpha: 0.12, grain: 16 },
  sky: { base: '#DFE6F4', blobs: ['#CCD7F1', '#F0F3FA', '#BCCBEE', '#E5E9F2'], line: '14,27,46', lineAlpha: 0.12, grain: 16 },
  dark: { base: '#0E1B2E', blobs: ['#1B2E52', '#12233D', '#203B74', '#0A1524'], line: '140,170,255', lineAlpha: 0.16, grain: 18 },
  ink: { base: '#0E1B2E', blobs: ['#16284A', '#0F1E36', '#1C3566', '#0B1627'], line: '160,185,255', lineAlpha: 0.08, grain: 16 },
};

const cache = new Map<string, string>();

/** Render brand artwork and return a data URL (cached). Browser only. */
export function brandArt(tone: Tone, seed: number, w = 900, h = 600): string {
  const key = `${tone}:${seed}:${w}x${h}`;
  const hit = cache.get(key);
  if (hit) return hit;
  if (typeof document === 'undefined') return '';
  const pal = PALETTES[tone];
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) return '';
  const rand = mulberry32(seed);

  // 1. colour field: base + soft blobs
  ctx.fillStyle = pal.base;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) {
    const x = rand() * w, y = rand() * h, r = (0.35 + rand() * 0.55) * Math.max(w, h);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const col = pal.blobs[i % pal.blobs.length];
    g.addColorStop(0, col + 'E6');
    g.addColorStop(1, col + '00');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // 2. topographic contours (marching squares on fbm noise)
  const noise = makeSimplex(seed);
  const step = 6, cols = Math.ceil(w / step) + 1, rows = Math.ceil(h / step) + 1;
  const f = new Float32Array(cols * rows);
  const sc = 0.0019 + rand() * 0.0012;
  for (let yy = 0; yy < rows; yy++)
    for (let xx = 0; xx < cols; xx++) {
      const x = xx * step, y = yy * step;
      f[yy * cols + xx] = noise(x * sc, y * sc) * 0.65 + noise(x * sc * 2.1 + 17, y * sc * 2.1 - 9) * 0.25 + noise(x * sc * 4.3 - 5, y * sc * 4.3 + 3) * 0.1;
    }
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  const levels = 11;
  for (let L = 0; L < levels; L++) {
    const th = -0.75 + (1.5 * L) / (levels - 1);
    const a = pal.lineAlpha * (L % 4 === 0 ? 1 : 0.55);
    ctx.strokeStyle = `rgba(${pal.line},${a})`;
    ctx.beginPath();
    for (let yy = 0; yy < rows - 1; yy++)
      for (let xx = 0; xx < cols - 1; xx++) {
        const v0 = f[yy * cols + xx], v1 = f[yy * cols + xx + 1], v2 = f[(yy + 1) * cols + xx + 1], v3 = f[(yy + 1) * cols + xx];
        const idx = (v0 > th ? 8 : 0) | (v1 > th ? 4 : 0) | (v2 > th ? 2 : 0) | (v3 > th ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        const x = xx * step, y = yy * step;
        const lerp = (a1: number, b1: number) => (th - a1) / (b1 - a1 || 1e-6);
        const top: [number, number] = [x + step * lerp(v0, v1), y];
        const right: [number, number] = [x + step, y + step * lerp(v1, v2)];
        const bottom: [number, number] = [x + step * lerp(v3, v2), y + step];
        const left: [number, number] = [x, y + step * lerp(v0, v3)];
        const seg = (p1: [number, number], p2: [number, number]) => { ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); };
        switch (idx) {
          case 1: case 14: seg(left, bottom); break;
          case 2: case 13: seg(bottom, right); break;
          case 3: case 12: seg(left, right); break;
          case 4: case 11: seg(top, right); break;
          case 5: seg(left, top); seg(bottom, right); break;
          case 6: case 9: seg(top, bottom); break;
          case 7: case 8: seg(left, top); break;
          case 10: seg(left, bottom); seg(top, right); break;
        }
      }
    ctx.stroke();
  }

  // 3. film grain
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * pal.grain;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);

  const url = c.toDataURL('image/jpeg', 0.86);
  cache.set(key, url);
  return url;
}

/** Tone guessed from an older CSS gradient string, so existing pages get matching artwork. */
export function toneFromBg(bg: string): Tone {
  const s = bg.toUpperCase();
  if (s.includes('3A3350') || s.includes('1F1D28')) return 'dark';
  if (s.includes('DCE8E1') || s.includes('9BB0A5') || s.includes('E4E9EC')) return 'sage';
  if (s.includes('F5E6F0') || s.includes('E4C6DA') || s.includes('ECE7E3')) return 'rose';
  if (s.includes('E2E8F6') || s.includes('E8EBF1')) return 'lavender';
  if (s.includes('E6E1FB') || s.includes('C8BDF3') || s.includes('ECEAF7') || s.includes('CFC6F2') && !s.includes('F3D7C6')) return 'lavender';
  return 'peach';
}

export const toneBase = (t: Tone) => PALETTES[t].base;

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Cur } from './db';

// Where the visitor is paying from. India sees rupees only; everyone else sees US dollars only.
// Detected from the visitor's IP (Vercel geolocation). If detection fails we use the international (USD) prices.
// Visitors can correct it (travelling, VPN); their choice is remembered on this device.
export type Region = 'IN' | 'INTL';
type Source = 'ip' | 'manual' | 'fallback';
type RegionState = { region: Region | null; cur: Cur | null; source: Source | null; setRegion: (r: Region) => void };

const Ctx = createContext<RegionState>({ region: null, cur: null, source: null, setRegion: () => {} });
const KEY = 'sb_region';

export function RegionProvider({ children }: { children: ReactNode }) {
  const [region, setR] = useState<Region | null>(null);
  const [source, setSource] = useState<Source | null>(null);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* storage blocked */ }
    if (saved === 'IN' || saved === 'INTL') { setR(saved); setSource('manual'); return; }
    let done = false;
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 4000);
    fetch('/api/geo', { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((g: { country?: string | null } | null) => {
        done = true;
        if (g?.country) { setR(g.country === 'IN' ? 'IN' : 'INTL'); setSource('ip'); }
        else { setR('INTL'); setSource('fallback'); }
      })
      .catch(() => { if (!done) { setR('INTL'); setSource('fallback'); } })
      .finally(() => clearTimeout(timer));
    return () => { clearTimeout(timer); ctl.abort(); };
  }, []);

  const setRegion = useCallback((r: Region) => {
    setR(r);
    setSource('manual');
    try { localStorage.setItem(KEY, r); } catch { /* ignore */ }
  }, []);

  return <Ctx.Provider value={{ region, cur: region ? (region === 'IN' ? 'INR' : 'USD') : null, source, setRegion }}>{children}</Ctx.Provider>;
}

export const useRegion = () => useContext(Ctx);

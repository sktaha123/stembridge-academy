import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Cur } from './db';

// Where the visitor is paying from, detected from their IP (Vercel geolocation).
// India sees rupees; everyone else sees US dollars. It can't be switched by the visitor:
// if detection fails we show the international (USD) prices.
export type Region = 'IN' | 'INTL';
type Source = 'ip' | 'fallback';
type RegionState = { region: Region | null; cur: Cur | null; source: Source | null; geoToken: string | null };

const Ctx = createContext<RegionState>({ region: null, cur: null, source: null, geoToken: null });

export function RegionProvider({ children }: { children: ReactNode }) {
  const [region, setR] = useState<Region | null>(null);
  const [source, setSource] = useState<Source | null>(null);
  const [geoToken, setToken] = useState<string | null>(null);

  useEffect(() => {
    try { localStorage.removeItem('sb_region'); } catch { /* storage blocked */ }   // old manual choice, no longer used
    let done = false;
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 4000);
    fetch('/api/geo', { signal: ctl.signal, cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((g: { country?: string | null; token?: string | null } | null) => {
        done = true;
        if (g?.country) { setR(g.country === 'IN' ? 'IN' : 'INTL'); setSource('ip'); setToken(g.token ?? null); }
        else { setR('INTL'); setSource('fallback'); }
      })
      .catch(() => { if (!done) { setR('INTL'); setSource('fallback'); } })
      .finally(() => clearTimeout(timer));
    return () => { clearTimeout(timer); ctl.abort(); };
  }, []);

  return <Ctx.Provider value={{ region, cur: region ? (region === 'IN' ? 'INR' : 'USD') : null, source, geoToken }}>{children}</Ctx.Provider>;
}

export const useRegion = () => useContext(Ctx);

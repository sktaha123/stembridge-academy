import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Cur } from '../lib/db';

/** Which price list applies here, decided by the server from the visitor's location.
    `cur` stays null when the location can't be read: show no price rather than a wrong one. */
export function useRegion() {
  const [cur, setCur] = useState<Cur | null>(null);
  const [checking, setChecking] = useState(true);
  const recheck = useCallback(() => {
    setChecking(true);
    supabase.functions.invoke('region', { method: 'POST' })
      .then(({ data }) => setCur(data?.currency === 'INR' || data?.currency === 'USD' ? data.currency : null), () => setCur(null))
      .finally(() => setChecking(false));
  }, []);
  useEffect(() => {
    try { localStorage.removeItem('sb_cur'); } catch { /* the old manual choice is no longer used */ }
    recheck();
  }, [recheck]);
  return { cur, checking, recheck, setCur };
}

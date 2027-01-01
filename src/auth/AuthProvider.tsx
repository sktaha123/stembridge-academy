import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import type { Profile } from '../lib/supabase';

// Loaded after first paint so public pages render without waiting for the auth library.
const sb = () => import('../lib/supabase').then((m) => m.supabase);

type AuthState = {
  session: Session | null;
  profile: Profile | null;
  isAdmin: boolean;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadUserData = useCallback(async (s: Session | null) => {
    if (!s) {
      setProfile(null);
      setIsAdmin(false);
      return;
    }
    const supabase = await sb();
    const [{ data: p }, { data: admin }] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', s.user.id).maybeSingle(),
      supabase.rpc('is_admin'),
    ]);
    setProfile((p as Profile | null) ?? null);
    setIsAdmin(admin === true);
  }, []);

  useEffect(() => {
    let active = true;
    let unsub = () => {};
    void sb().then((supabase) => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      setSession(data.session);
      await loadUserData(data.session);
      if (active) setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      // Defer database calls out of the auth callback, as Supabase recommends.
      setTimeout(() => {
        void loadUserData(s);
      }, 0);
    });
    unsub = () => sub.subscription.unsubscribe();
    if (!active) unsub();
    });
    return () => {
      active = false;
      unsub();
    };
  }, [loadUserData]);

  const value: AuthState = {
    session,
    profile,
    isAdmin,
    loading,
    refreshProfile: () => loadUserData(session),
    signOut: async () => {
      await (await sb()).auth.signOut();
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

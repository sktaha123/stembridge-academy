import { createClient } from '@supabase/supabase-js';

// The URL and publishable key are public by design: access is controlled by
// Row Level Security in the database. Never put a secret or service-role key here.
const url = import.meta.env.VITE_SUPABASE_URL ?? 'https://jmzjtoihvhzrkaeumedb.supabase.co';
const publishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? 'sb_publishable_cpHKKSU4BkFXIeKGLON62w_Owo81zsm';

export const supabase = createClient(url, publishableKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});

export type Profile = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  location: string | null;
  created_at: string;
};

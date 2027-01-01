import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { Field, Notice } from '../components/AuthCard';
import { supabase } from '../lib/supabase';

export default function AccountPage() {
  const { profile, isAdmin, refreshProfile, signOut } = useAuth();
  const [form, setForm] = useState({ full_name: '', phone: '', location: '' });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    if (profile) setForm({ full_name: profile.full_name, phone: profile.phone ?? '', location: profile.location ?? '' });
  }, [profile]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setMsg(null);
    setBusy(true);
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: form.full_name.trim(), phone: form.phone.trim() || null, location: form.location.trim() || null })
      .eq('id', profile.id);
    setBusy(false);
    if (error) return setMsg({ kind: 'error', text: error.message });
    await refreshProfile();
    setMsg({ kind: 'success', text: 'Profile saved.' });
  }

  return (
    <main className="dash">
      <header className="dash__top">
        <Link to="/" className="auth__brand">STEMBridge Academy</Link>
        <div className="dash__actions">
          {isAdmin && <Link to="/admin" className="btn btn--ghost">Admin</Link>}
          <button className="btn btn--ghost" onClick={() => void signOut()}>Log out</button>
        </div>
      </header>
      <section className="dash__body">
        <h1 className="dash__title">Hello, {profile?.full_name ?? 'there'}</h1>
        <p className="auth__muted">{profile?.email}</p>
        <form className="auth__form dash__card" onSubmit={onSubmit}>
          <h2 className="dash__h2">Your details</h2>
          <Field label="Full name" required maxLength={120} value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <Field label="Phone number" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Field label="City and country" maxLength={120} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
          <button className="btn btn--primary" disabled={busy || !profile}>{busy ? 'Saving…' : 'Save changes'}</button>
        </form>
      </section>
    </main>
  );
}

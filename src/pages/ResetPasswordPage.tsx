import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthCard, { Field, Notice } from '../components/AuthCard';
import { supabase } from '../lib/supabase';
import { useAuth } from '../auth/AuthProvider';

export default function ResetPasswordPage() {
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (password.length < 8) return setError('Use a password of at least 8 characters.');
    setBusy(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) return setError(err.message);
    navigate('/dashboard', { replace: true });
  }

  if (!loading && !session) {
    return (
      <AuthCard title="Link expired" footer={<Link to="/forgot-password">Request a new link</Link>}>
        <p className="auth__muted">This reset link is invalid or has expired.</p>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Choose a new password">
      <form className="auth__form" onSubmit={onSubmit}>
        <Field label="New password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <Notice kind="error">{error}</Notice>}
        <button className="btn btn--primary" disabled={busy || loading}>
          {busy ? 'Saving…' : 'Save password'}
        </button>
      </form>
    </AuthCard>
  );
}

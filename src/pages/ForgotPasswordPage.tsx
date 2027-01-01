import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthCard, { Field, Notice } from '../components/AuthCard';
import { supabase } from '../lib/supabase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setBusy(false);
    if (err) return setError(err.message);
    setDone(true);
  }

  return (
    <AuthCard
      title="Reset your password"
      subtitle="We'll email you a link to choose a new one."
      footer={<Link to="/login">Back to log in</Link>}
    >
      {done ? (
        <Notice kind="success">If an account exists for {email}, a reset link is on its way.</Notice>
      ) : (
        <form className="auth__form" onSubmit={onSubmit}>
          <Field label="Email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {error && <Notice kind="error">{error}</Notice>}
          <button className="btn btn--primary" disabled={busy}>
            {busy ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
      )}
    </AuthCard>
  );
}

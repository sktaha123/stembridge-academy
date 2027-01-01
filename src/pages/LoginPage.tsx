import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthCard, { Field, Notice } from '../components/AuthCard';
import { supabase } from '../lib/supabase';
import { useAuth } from '../auth/AuthProvider';

export default function LoginPage() {
  const { session, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!loading && session) return <Navigate to={from ?? (isAdmin ? '/admin' : '/account')} replace />;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (err) return setError(err.message === 'Invalid login credentials' ? 'Wrong email or password.' : err.message);
    navigate(from ?? '/account', { replace: true });
  }

  return (
    <AuthCard
      title="Log in"
      footer={
        <>
          New here? <Link to="/register">Create an account</Link>
        </>
      }
    >
      <form className="auth__form" onSubmit={onSubmit}>
        <Field label="Email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Link to="/forgot-password" className="auth__link">
          Forgot password?
        </Link>
        {error && <Notice kind="error">{error}</Notice>}
        <button className="btn btn--primary" disabled={busy}>
          {busy ? 'Logging in…' : 'Log in'}
        </button>
      </form>
    </AuthCard>
  );
}

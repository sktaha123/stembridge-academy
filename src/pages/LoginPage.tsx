import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthCard, { Field, Notice } from '../components/AuthCard';
import { supabase } from '../lib/supabase';
import { useAuth } from '../auth/AuthProvider';

// Supabase sends users back with the error in the URL hash, e.g.
// #error=access_denied&error_code=otp_expired&error_description=...
function readLinkError(): string {
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const code = hash.get('error_code');
  if (!code) return '';
  window.history.replaceState(null, '', window.location.pathname);
  if (code === 'otp_expired') return 'That email link has expired. Enter your email below to get a new one.';
  return hash.get('error_description')?.replace(/\+/g, ' ') ?? 'That email link did not work. Please try again.';
}

export default function LoginPage() {
  const { session, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [needsConfirm, setNeedsConfirm] = useState(false);

  useEffect(() => {
    const linkError = readLinkError();
    if (linkError) {
      setError(linkError);
      setNeedsConfirm(true);
    }
  }, []);

  if (!loading && session) return <Navigate to={from ?? (isAdmin ? '/admin' : '/dashboard')} replace />;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setInfo('');
    setBusy(true);
    const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (!err) return navigate(from ?? '/dashboard', { replace: true });
    if (err.code === 'email_not_confirmed') {
      setNeedsConfirm(true);
      return setError('Please confirm your email first. Check your inbox, or send a new link below.');
    }
    setError(err.message === 'Invalid login credentials' ? 'Wrong email or password.' : err.message);
  }

  async function resend() {
    if (!email.trim()) return setError('Enter your email above first.');
    setError('');
    setBusy(true);
    const { error: err } = await supabase.auth.resend({
      type: 'signup',
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/account` },
    });
    setBusy(false);
    if (err) return setError(err.message);
    setInfo(`A new confirmation link is on its way to ${email.trim()}. It works for 1 hour.`);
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
        {info && <Notice kind="success">{info}</Notice>}
        <button className="btn btn--primary" disabled={busy}>
          {busy ? 'Please wait…' : 'Log in'}
        </button>
        {needsConfirm && (
          <button type="button" className="btn btn--ghost" disabled={busy} onClick={() => void resend()}>
            Resend confirmation email
          </button>
        )}
      </form>
    </AuthCard>
  );
}

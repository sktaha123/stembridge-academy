import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthCard, { Field, Notice } from '../components/AuthCard';
import { supabase } from '../lib/supabase';

export default function RegisterPage() {
  const [form, setForm] = useState({ fullName: '', studentName: '', studentGrade: '', email: '', phone: '', location: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) return setError('Use a password of at least 8 characters.');
    if (!/^\+?[0-9 ()-]{7,20}$/.test(form.phone.trim())) return setError('Enter a valid phone number, with country code.');
    setBusy(true);
    const { error: err } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: { full_name: form.fullName.trim(), phone: form.phone.trim(), location: form.location.trim(), student_name: form.studentName.trim(), student_grade: form.studentGrade.trim() },
      },
    });
    setBusy(false);
    if (err) return setError(err.message);
    setSent(true);
  }

  if (sent) {
    return (
      <AuthCard title="Check your email" subtitle={`We sent a confirmation link to ${form.email}.`}>
        <p className="auth__muted">Open it within 1 hour to activate your account, then log in.</p>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="One account for each student."
      footer={
        <>
          Already have an account? <Link to="/login">Log in</Link>
        </>
      }
    >
      <form className="auth__form" onSubmit={onSubmit}>
        <Field label="Parent or guardian name" required maxLength={120} autoComplete="name" value={form.fullName} onChange={set('fullName')} />
        <Field label="Student's full name" required maxLength={120} value={form.studentName} onChange={set('studentName')} />
        <Field label="Student's grade or standard" required maxLength={40} placeholder="Grade 6" value={form.studentGrade} onChange={set('studentGrade')} />
        <Field label="Email" type="email" required autoComplete="email" value={form.email} onChange={set('email')} />
        <Field label="Phone number" type="tel" required placeholder="+91 98765 43210" autoComplete="tel" value={form.phone} onChange={set('phone')} />
        <Field label="City and country" required maxLength={120} placeholder="City, Country" autoComplete="address-level2" value={form.location} onChange={set('location')} />
        <Field label="Password" type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={set('password')} />
        {error && <Notice kind="error">{error}</Notice>}
        <button className="btn btn--primary" disabled={busy}>
          {busy ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthCard>
  );
}

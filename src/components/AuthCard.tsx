import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../site/Brand';
import '../portal/nb-portal.css';

export default function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="auth">
      <Link to="/" className="auth__brand" aria-label="STEMbridge home">
        <Logo size={24} />
      </Link>
      <section className="auth__card">
        <h1 className="auth__title">{title}</h1>
        {subtitle && <p className="auth__muted">{subtitle}</p>}
        {children}
      </section>
      {footer && <p className="auth__footer">{footer}</p>}
    </main>
  );
}

export function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input className="field__input" {...props} />
    </label>
  );
}

export function Notice({ kind, children }: { kind: 'error' | 'success'; children: ReactNode }) {
  return (
    <p className={`notice notice--${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  );
}

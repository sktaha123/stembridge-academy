import { Suspense, type ReactNode } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { ObjectDefs, Obj } from '../site/Obj';
import { Logo } from '../site/Brand';
import '../site/site.css';
import './portal.css';

export type NavItem = { to: string; label: string; end?: boolean; badge?: number };

export default function PortalShell({ nav, help, extra, outletContext }: { nav: NavItem[]; help?: ReactNode; extra?: ReactNode; outletContext?: unknown }) {
  const { signOut } = useAuth();
  return (
    <div className="site" style={{ background: '#EDEEEC' }}>
      <ObjectDefs />
      <div className="portal">
        <aside className="p-side">
          <Link to="/" className="brand" aria-label="STEMbridge home"><Logo size={20} /></Link>
          <nav aria-label="Portal">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end}>
                {n.label}
                {!!n.badge && <span className="badge">{n.badge}</span>}
              </NavLink>
            ))}
          </nav>
          {extra}
          {help && (
            <div className="help">
              <Obj name="bulb" style={{ right: -6, top: -18, width: 48 }} />
              {help}
            </div>
          )}
          <button type="button" className="out" onClick={() => void signOut()}>Log out</button>
        </aside>
        <div style={{ minWidth: 0 }}>
          <nav className="p-mobile-nav" aria-label="Portal sections">
            {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.end}>{n.label}{n.badge ? ` (${n.badge})` : ''}</NavLink>)}
            <a href="#logout" onClick={(e) => { e.preventDefault(); void signOut(); }}>Log out</a>
          </nav>
          <main className="p-main">
            <Suspense fallback={<p className="p-muted">Loading…</p>}><Outlet context={outletContext} /></Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}

export function PTop({ eyebrow, title, right }: { eyebrow?: string; title: ReactNode; right?: ReactNode }) {
  return (
    <div className="p-top">
      <div>
        {eyebrow && <p>{eyebrow}</p>}
        <h1>{title}</h1>
      </div>
      {right}
    </div>
  );
}

export function StatusTag({ s }: { s: string }) {
  const cls = ['paid', 'closed'].includes(s) ? 'ok' : ['pending', 'created', 'waiting'].includes(s) ? 'warn' : ['failed', 'cancelled', 'refunded'].includes(s) ? 'bad' : s === 'new' ? 'new' : '';
  const label: Record<string, string> = { paid: 'Paid', pending: 'Awaiting payment', created: 'Started', failed: 'Failed', cancelled: 'Cancelled', refunded: 'Refunded', new: 'New', open: 'Open', waiting: 'Waiting on parent', closed: 'Closed' };
  return <span className={`tag ${cls}`}>{label[s] ?? s}</span>;
}

import { Suspense, useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { ObjectDefs, Obj } from '../site/Obj';
import { Logo } from '../site/Brand';
import { MenuButton, SideMenu } from '../site/SideMenu';
import '../site/site.css';
import './portal.css';
import './nb-portal.css';

export type NavItem = { to: string; label: string; end?: boolean; badge?: number };

export default function PortalShell({ nav, help, extra, outletContext }: { nav: NavItem[]; help?: ReactNode; extra?: ReactNode; outletContext?: unknown }) {
  const { signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <div className="site pshell">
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
          <MenuButton open={open} onClick={() => setOpen(true)} dot={nav.some((n) => !!n.badge)} />
        </aside>
        <div style={{ minWidth: 0 }}>
          <main className="p-main">
            <Suspense fallback={<p className="p-muted">Loading…</p>}><Outlet context={outletContext} /></Suspense>
          </main>
        </div>
      </div>
      <SideMenu open={open} onClose={() => setOpen(false)} title="Menu" label="Portal menu"
        footer={<button type="button" onClick={() => void signOut()}>Log out</button>}>
        {nav.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end}>
            {n.label}
            {!!n.badge && <span className="badge">{n.badge}</span>}
          </NavLink>
        ))}
      </SideMenu>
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

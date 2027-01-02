import { Suspense, useEffect, useState, type ReactNode } from 'react';
import Loader from '../components/Loader';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { ObjectDefs, Obj } from '../site/Obj';
import { Logo } from '../site/Brand';
import '../site/site.css';
import './portal.css';
import './nb-portal.css';

export type NavItem = { to: string; label: string; end?: boolean; badge?: number; tab?: boolean; icon?: string };

const ICONS: Record<string, string> = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  inbox: 'M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0 0-6M22 21c0-3-2-5-5-5',
  more: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
};
function Icon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={ICONS[name] ?? ICONS.more} /></svg>;
}

export default function PortalShell({ nav, help, extra, outletContext }: { nav: NavItem[]; help?: ReactNode; extra?: ReactNode; outletContext?: unknown }) {
  const { signOut } = useAuth();
  const loc = useLocation();
  const [more, setMore] = useState(false);
  useEffect(() => setMore(false), [loc.pathname]);
  const tabs = nav.filter((n) => n.tab);
  const rest = nav.filter((n) => !n.tab);
  const current = [...nav].sort((a, b) => b.to.length - a.to.length).find((n) => (n.end ? loc.pathname === n.to : loc.pathname.startsWith(n.to)));
  const restBadge = rest.reduce((a, n) => a + (n.badge ?? 0), 0);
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
        </aside>
        <div style={{ minWidth: 0 }}>
          <header className="m-bar">
            <Link to="/" aria-label="STEMbridge home"><Logo size={17} /></Link>
            <span className="m-title">{current?.label}</span>
          </header>
          <main className="p-main">
            <Suspense fallback={<Loader />}><Outlet context={outletContext} /></Suspense>
          </main>
        </div>
      </div>
      {tabs.length > 0 && (
        <nav className="m-tabs" aria-label="Portal sections">
          {tabs.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end}>
              <span className="ic"><Icon name={n.icon ?? 'more'} />{!!n.badge && <i>{n.badge}</i>}</span>{n.label}
            </NavLink>
          ))}
          <button type="button" className={more || (!tabs.includes(current!) && current) ? 'active' : ''} onClick={() => setMore((v) => !v)} aria-expanded={more}>
            <span className="ic"><Icon name="more" />{restBadge > 0 && <i>{restBadge}</i>}</span>More
          </button>
        </nav>
      )}
      {more && (
        <div className="m-sheet-bg" onClick={() => setMore(false)}>
          <div className="m-sheet" role="dialog" aria-label="More" onClick={(e) => e.stopPropagation()}>
            <span className="m-grab" aria-hidden />
            {rest.map((n) => <NavLink key={n.to} to={n.to} end={n.end}>{n.label}{!!n.badge && <span className="badge">{n.badge}</span>}<span aria-hidden>›</span></NavLink>)}
            <Link to="/">View the website<span aria-hidden>›</span></Link>
            <button type="button" onClick={() => void signOut()}>Log out</button>
          </div>
        </div>
      )}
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

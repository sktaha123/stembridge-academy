import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ObjectDefs } from './Obj';
import { MessageButton } from './MessageButton';
import { useAuth } from '../auth/AuthProvider';
import { PROGRAMS } from './content';
import { Logo } from './Brand';
import { useReveal } from './useReveal';
import './site.css';

export const WHATSAPP = 'https://wa.me/918169872466';
export const THREADS = 'https://www.threads.net/@bridgingstemwith_maria';

const RESOURCES = [
  { to: '/homeschooling', label: 'Homeschooling', note: 'For homeschooled and independent learners' },
  { to: '/learning-experiences', label: 'Learning experiences', note: 'Inside our classes' },
  { to: '/faq', label: 'FAQ', note: 'Common questions from parents' },
];

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const { session, isAdmin } = useAuth();
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const account = session ? (isAdmin ? '/admin' : '/dashboard') : '/login';

  return (
    <>
      <header className="s-header">
        <Link to="/" className="s-logo" aria-label="STEMbridge home"><Logo size={22} /></Link>
        <nav className="s-nav" aria-label="Main">
          <div className={`s-drop${pathname.startsWith('/programs') ? ' active' : ''}`}>
            <button type="button" aria-haspopup="true">Programs ⌄</button>
            <div className="s-drop-menu">
              <Link to="/programs">All programs<small>Compare every option</small></Link>
              {PROGRAMS.map((p) => (
                <Link key={p.slug} to={`/programs/${p.slug}`}>{p.name}<small>{p.audience}</small></Link>
              ))}
            </div>
          </div>
          <NavLink to="/how-we-teach">How We Teach</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <div className={`s-drop${['/homeschooling', '/learning-experiences', '/faq'].includes(pathname) ? ' active' : ''}`}>
            <button type="button" aria-haspopup="true">Resources ⌄</button>
            <div className="s-drop-menu">
              {RESOURCES.map((r) => (
                <Link key={r.to} to={r.to}>{r.label}<small>{r.note}</small></Link>
              ))}
            </div>
          </div>
        </nav>
        <div className="s-actions">
          <Link to={account} className="btn btn-ghost">{session ? 'My account' : 'Log in'}</Link>
          <Link to="/contact" className="btn btn-dark">Enquire now</Link>
          <button type="button" className="s-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={open ? 'M3 3l12 12M15 3L3 15' : 'M2 5h14M2 9h14M2 13h14'} stroke="#0F1729" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>
      <nav className={`s-mobile${open ? ' open' : ''}`} aria-label="Mobile">
        <Link to="/programs">Programs</Link>
        {PROGRAMS.map((p) => <Link key={p.slug} className="sub" to={`/programs/${p.slug}`}>{p.name}</Link>)}
        <Link to="/how-we-teach">How We Teach</Link>
        <Link to="/about">About Us</Link>
        {RESOURCES.map((r) => <Link key={r.to} to={r.to}>{r.label}</Link>)}
        <Link to="/contact">Contact</Link>
        <Link to={account}>{session ? 'My account' : 'Log in'}</Link>
      </nav>
    </>
  );
}

function Footer() {
  return (
    <footer className="s-footer">
      <div>
        <p className="brand" style={{ margin: '0 0 10px' }}><Logo size={20} /></p>
        <p style={{ margin: 0, lineHeight: 1.6 }}>Understand deeply. Perform naturally.</p>
      </div>
      <div>
        <h4>Programs</h4>
        {PROGRAMS.map((p) => <Link key={p.slug} to={`/programs/${p.slug}`}>{p.name}</Link>)}
      </div>
      <div>
        <h4>Academy</h4>
        <Link to="/about">About us</Link>
        <Link to="/how-we-teach">How we teach</Link>
        <Link to="/homeschooling">Homeschooling</Link>
        <Link to="/learning-experiences">Learning experiences</Link>
        <Link to="/faq">FAQ</Link>
      </div>
      <div>
        <h4>Contact</h4>
        <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp +91 81698 72466</a>
        <a href={THREADS} target="_blank" rel="noreferrer">Threads @bridgingstemwith_maria</a>
        <Link to="/policies#privacy">Privacy</Link>
        <Link to="/policies#terms">Terms</Link>
        <Link to="/policies#enrollment-payment">Enrollment &amp; payment</Link>
      </div>
    </footer>
  );
}

export default function SiteLayout() {
  useReveal();
  return (
    <div className="site">
      <ObjectDefs />
      <span id="scroll-progress" aria-hidden="true" />
      <ScrollManager />
      <Header />
      <main>
        <Suspense fallback={<div style={{ minHeight: '70vh' }} />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MessageButton />
    </div>
  );
}

import { Suspense, useEffect, useRef, useState } from 'react';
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

const TITLES: Record<string, string> = {
  '/': 'STEMbridge Academy · Understand Deeply. Perform Naturally.',
  '/programs': 'Programs', '/programs/foundation': 'Foundation Program (Grades 4–7)', '/programs/advanced': 'Advanced Program (Std 8–12)',
  '/programs/personalized': 'Personalized 1:1 Learning', '/programs/competitive-exams': 'Competitive Exam Preparation (NEET-UG)',
  '/programs/academic-counselling': 'Academic Counselling', '/about': 'About', '/how-we-teach': 'How We Teach', '/homeschooling': 'Homeschooling',
  '/learning-experiences': 'Learning Experiences', '/faq': 'FAQ', '/contact': 'Contact & Enrolment', '/policies': 'Policies', '/checkout': 'Register',
};

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const t = TITLES[pathname];
    document.title = pathname === '/' ? TITLES['/'] : `${t ?? 'Page not found'} · STEMbridge Academy`;
  }, [pathname]);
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

function Chevron() {
  return (
    <svg className="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Nav dropdown: opens on hover (mouse), click/tap and keyboard; Escape or outside click closes. */
function Dropdown({ label, active, children }: { label: string; active: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);
  return (
    <div ref={ref} className={`s-drop${active ? ' active' : ''}${open ? ' open' : ''}`}
      onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setOpen(true)}
      onMouseLeave={() => window.matchMedia('(hover: hover)').matches && setOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(!open)}>
        {label}<Chevron />
      </button>
      <div className="s-drop-menu" role="menu">{children}</div>
    </div>
  );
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
          <Dropdown label="Programs" active={pathname.startsWith('/programs')}>
            {PROGRAMS.map((p) => (
              <Link key={p.slug} role="menuitem" to={`/programs/${p.slug}`}>{p.name}<small>{p.audience}</small></Link>
            ))}
            <Link role="menuitem" to="/programs" className="all">Compare all programs →</Link>
          </Dropdown>
          <NavLink to="/how-we-teach">How We Teach</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <Dropdown label="Resources" active={['/homeschooling', '/learning-experiences', '/faq'].includes(pathname)}>
            {RESOURCES.map((r) => (
              <Link key={r.to} role="menuitem" to={r.to}>{r.label}<small>{r.note}</small></Link>
            ))}
          </Dropdown>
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
        <NavLink end to="/programs">Programs</NavLink>
        {PROGRAMS.map((p) => <NavLink end key={p.slug} className="sub" to={`/programs/${p.slug}`}>{p.name}</NavLink>)}
        <NavLink end to="/how-we-teach">How We Teach</NavLink>
        <NavLink end to="/about">About Us</NavLink>
        {RESOURCES.map((r) => <NavLink end key={r.to} to={r.to}>{r.label}</NavLink>)}
        <NavLink end to="/contact">Contact</NavLink>
        <NavLink end to={account}>{session ? 'My account' : 'Log in'}</NavLink>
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

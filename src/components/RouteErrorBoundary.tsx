import { Component, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

const CHUNK = /dynamically imported module|importing a module script|Unable to preload|Loading chunk|Loading CSS chunk|error loading/i;
const KEY = 'sb_chunk_reload';

/** After a new deploy an open tab can still point at old files. Reload once to pick up the new site. */
export function reloadOnceForNewVersion(): boolean {
  try {
    const last = Number(sessionStorage.getItem(KEY) ?? 0);
    if (Date.now() - last < 15000) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch { /* storage blocked: still try once */ }
  window.location.reload();
  return true;
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err: unknown) {
    if (CHUNK.test(String((err as Error)?.message ?? err))) reloadOnceForNewVersion();
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center', fontFamily: 'Sora, system-ui, sans-serif' }}>
        <div>
          <h1 style={{ fontSize: 26, margin: '0 0 8px' }}>This page didn't load</h1>
          <p style={{ margin: '0 0 18px', color: '#475467' }}>The site may have just been updated. Reload to continue.</p>
          <button type="button" onClick={() => { const u = new URL(window.location.href); u.searchParams.set('r', String(Date.now())); window.location.replace(u.toString()); }} style={{ font: 'inherit', fontWeight: 600, padding: '12px 22px', borderRadius: 14, border: '2px solid #101828', background: '#FFD23F', boxShadow: '3px 3px 0 #101828', cursor: 'pointer' }}>Reload page</button>
        </div>
      </div>
    );
  }
}

/** Resets when the visitor navigates, so one failed page never blanks the rest of the site. */
export default function RouteErrorBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <Boundary key={pathname}>{children}</Boundary>;
}

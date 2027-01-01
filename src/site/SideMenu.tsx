import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import './sidemenu.css';

/** Three-line menu button. Hidden on wide screens, where the full navigation shows. */
export function MenuButton({ open, onClick, dot }: { open: boolean; onClick: () => void; dot?: boolean }) {
  return (
    <button type="button" className="sm-btn" aria-label={dot ? 'Menu, new messages' : 'Menu'} aria-expanded={open} onClick={onClick}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 9h14M2 13h14" stroke="#101828" strokeWidth="2" strokeLinecap="round" /></svg>
      {dot && <span className="sm-dot" aria-hidden="true" />}
    </button>
  );
}

/** Menu panel that slides in from the right. Fixed to the screen, so it is fully visible wherever the page is scrolled. */
export function SideMenu({ open, onClose, title, label, children, footer }: {
  open: boolean; onClose: () => void; title: ReactNode; label: string; children: ReactNode; footer?: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden'; // keep the page where it was while the menu is open
    if (gap) root.style.paddingRight = `${gap}px`;
    panel.current?.querySelector<HTMLElement>('.sm-close')?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close.current();
      if (e.key !== 'Tab' || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>('a[href], button')];
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const wide = window.matchMedia('(min-width: 921px)');
    const onWide = () => { if (wide.matches) close.current(); };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      root.style.overflow = '';
      root.style.paddingRight = '';
      before?.focus({ preventScroll: true });
    };
  }, [open]);

  // Any link closes the menu, including one to the page you are already on.
  const onClick = (e: MouseEvent) => { if ((e.target as HTMLElement).closest('a')) onClose(); };

  return (
    <div className={`sm${open ? ' open' : ''}`} inert={!open}>
      <div className="sm-shade" onClick={onClose} />
      <div ref={panel} className="sm-panel" role="dialog" aria-modal="true" aria-label={label} onClick={onClick}>
        <div className="sm-head">
          <span className="sm-title">{title}</span>
          <button type="button" className="sm-close" aria-label="Close menu" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="#101828" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
        <nav className="sm-nav" aria-label={label}>{children}</nav>
        {footer && <div className="sm-foot">{footer}</div>}
      </div>
    </div>
  );
}

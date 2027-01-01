import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TARGETS = [
  'main section > :not(.rows):not(.pgrid):not(.stats):not(.grid):not(.keys):not(.split)',
  'main .split > *', 'main .hero > *', 'main .rows > .row', 'main .pgrid > *', 'main .stats > div', 'main .grid > *', 'main .keys > div',
].join(',');

/** Content rises into place as it scrolls into view. */
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    let io: IntersectionObserver | undefined;
    const t = setTimeout(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => !el.classList.contains('rv') && !el.closest('.rv-skip'));
      io = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io!.unobserve(e.target); }
      }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
      for (const el of els) {
        const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
        el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 70}ms`);
        el.classList.add('rv');
        io.observe(el);
      }
    }, 30);
    return () => { clearTimeout(t); io?.disconnect(); };
  }, [pathname]);
}

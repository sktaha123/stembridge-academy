import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TARGETS = [
  'main section > :not(.rows):not(.pgrid):not(.stats):not(.grid):not(.keys):not(.split):not(.no-rv):not(.marquee):not(.doodles)',
  'main .split > *', 'main .hero > *', 'main .rows > .row', 'main .pgrid > *', 'main .stats > div', 'main .grid > *', 'main .keys > div',
].join(',');

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Motion system: reveal on scroll, count-up numbers, parallax, scroll-linked rails and page progress. */
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (reduced() || !('IntersectionObserver' in window)) {
      document.querySelectorAll<HTMLElement>('[data-rail]').forEach((r) => r.style.setProperty('--p', '1'));
      document.querySelectorAll<HTMLElement>('[data-step]').forEach((s) => s.classList.add('on'));
      return;
    }
    let io: IntersectionObserver | undefined;
    let raf = 0;
    let rails: HTMLElement[] = [];
    let px: HTMLElement[] = [];
    let steps: HTMLElement[] = [];
    const bar = document.getElementById('scroll-progress');

    const frame = () => {
      raf = 0;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      if (bar) bar.style.transform = `scaleX(${Math.min(1, window.scrollY / Math.max(1, doc.scrollHeight - vh))})`;
      for (const r of rails) {
        const b = r.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.78 - b.top) / Math.max(1, b.height)));
        r.style.setProperty('--p', p.toFixed(3));
      }
      for (const el of px) {
        const b = el.getBoundingClientRect();
        if (b.bottom < -200 || b.top > vh + 200) continue;
        const f = Number(el.dataset.px || 0.08);
        el.style.transform = `translate3d(0, ${((b.top + b.height / 2 - vh / 2) * -f).toFixed(1)}px, 0)`;
      }
      for (const s of steps) {
        const b = s.getBoundingClientRect();
        s.classList.toggle('on', b.top < vh * 0.62);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const countUp = (el: HTMLElement) => {
      const m = el.textContent?.match(/^(\D*?)(\d+)(.*)$/);
      if (!m || Number(m[2]) > 2000 || el.dataset.counted) return;
      el.dataset.counted = '1';
      const [, pre, num, post] = m;
      const end = Number(num), t0 = performance.now(), dur = 900;
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = `${pre}${Math.round(end * (1 - Math.pow(1 - k, 3)))}${post}`;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const t = setTimeout(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => !el.classList.contains('rv'));
      io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add('in');
          el.querySelectorAll<HTMLElement>('.stats b, [data-count]').forEach(countUp);
          if (el.matches('.stats > div')) el.querySelectorAll<HTMLElement>('b').forEach(countUp);
          io!.unobserve(el);
        }
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      for (const el of els) {
        const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
        el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 6) * 70}ms`);
        el.classList.add('rv');
        io.observe(el);
      }
      rails = Array.from(document.querySelectorAll<HTMLElement>('[data-rail]'));
      steps = Array.from(document.querySelectorAll<HTMLElement>('[data-step]'));
      px = window.matchMedia('(min-width: 861px)').matches ? Array.from(document.querySelectorAll<HTMLElement>('[data-px]')) : [];
      frame();
    }, 40);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(t);
      io?.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);
}

import type { NavHref } from '../config/site';

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Scroll to a section after an overlay has closed. Accounts for the floating
 * header, and keeps the URL hash in sync without triggering a second jump.
 */
export function scrollToHash(href: NavHref): void {
  const target = document.querySelector<HTMLElement>(href);
  if (!target) return;

  if (href === '#home') {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  } else {
    const headerOffset = window.innerWidth < 1024 ? 84 : 96;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  if (window.location.hash !== href) {
    window.history.replaceState(null, '', href);
  }
}

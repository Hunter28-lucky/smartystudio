import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/transitions';

/**
 * Observes all `[data-reveal]` elements within the current route and flips
 * them to `data-reveal="visible"` as they enter the viewport. Unobserves
 * immediately so there is zero ongoing scroll overhead.
 */
export function useScrollReveal(key: string): void {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (nodes.length === 0) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((el) => {
        el.dataset.reveal = 'visible';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.dataset.reveal = 'visible';
            observer.unobserve(el);
          }
        }
      },
      { rootMargin: '0px 0px -36px 0px', threshold: 0.04 }
    );

    for (const el of nodes) {
      if (el.dataset.reveal !== 'visible') {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [key]);
}

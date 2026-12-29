import { flushSync } from 'react-dom';
import type { NavigateFunction, NavigateOptions, To } from 'react-router-dom';

/* --------------------------------------------------------------------------
 * Shared-element View Transition state for Product Card -> PDP morphs
 * -------------------------------------------------------------------------- */
let pendingProductSlug: string | null = null;
let activeCardImgEl: HTMLElement | null = null;

export function getActiveProductMorphSlug(): string | null {
  return pendingProductSlug;
}

export function clearActiveProductMorph(): void {
  pendingProductSlug = null;
  if (activeCardImgEl) {
    activeCardImgEl.style.viewTransitionName = '';
    activeCardImgEl = null;
  }
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

interface TransitionNavigateOptions extends NavigateOptions {
  productSlug?: string;
  sourceEl?: HTMLElement | null;
}

export function navigateWithTransition(
  navigate: NavigateFunction,
  to: To,
  options?: TransitionNavigateOptions
): void {
  const { productSlug, sourceEl, ...navOpts } = options ?? {};

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };

  if (!doc.startViewTransition || prefersReducedMotion()) {
    navigate(to, navOpts);
    return;
  }

  // Assign shared view-transition-name to the clicked product card image
  clearActiveProductMorph();
  if (productSlug && sourceEl) {
    pendingProductSlug = productSlug;
    activeCardImgEl = sourceEl;
    sourceEl.style.viewTransitionName = 'product-hero';
  }

  const transition = doc.startViewTransition(() => {
    flushSync(() => {
      navigate(to, navOpts);
    });
  });

  transition.finished.finally(() => {
    // Clean up card-side temporary name; keep PDP cleared too on next nav
    if (activeCardImgEl) {
      activeCardImgEl.style.viewTransitionName = '';
      activeCardImgEl = null;
    }
    pendingProductSlug = null;
  });
}

/* --------------------------------------------------------------------------
 * Top-layer (<dialog>) discrete exit transition probe & helper
 * -------------------------------------------------------------------------- */
let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.CSS?.supports?.('overlay', 'auto')) &&
    canTransitionDisplay()
  );
}

export async function closeDialogSmoothly(dialog: HTMLDialogElement | null): Promise<void> {
  if (!dialog || !dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => window.setTimeout(r, 420)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }

  dialog.close();
}

/* --------------------------------------------------------------------------
 * Route chunk prefetchers (registered by App.tsx)
 * -------------------------------------------------------------------------- */
type LoaderFn = () => Promise<unknown>;
const routePrefetchers: Record<string, LoaderFn> = {};
const prefetched = new Set<string>();

export function registerRoutePrefetchers(map: Record<string, LoaderFn>): void {
  Object.assign(routePrefetchers, map);
}

export function prefetchRoute(path: string): void {
  if (prefetched.has(path)) return;
  let key: string | null = null;
  if (path.startsWith('/product/')) key = 'product';
  else if (path === '/bag') key = 'bag';
  else if (path === '/checkout') key = 'checkout';
  else if (
    ['/new-in', '/men', '/women', '/anime', '/toys', '/tech', '/all'].includes(path)
  ) {
    key = 'category';
  } else if (path !== '/') {
    key = 'info';
  }

  if (key && routePrefetchers[key]) {
    prefetched.add(path);
    void routePrefetchers[key]();
  }
}

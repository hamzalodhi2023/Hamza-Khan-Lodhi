import {
  StrictMode,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from 'react';
import { createRoot } from 'react-dom/client';
import { preloadRoute, resolvePath, routeLoaders } from './routes';
import { syncDocumentHead } from './head';

type View = { path: string; Component: ComponentType };

/**
 * Client-side navigation over the prerendered multi-page build.
 *
 * Each URL is still a real HTML document with its own metadata (crawlers and
 * hard loads see exactly what they saw before). Once a page is loaded, clicks
 * on internal page links are intercepted, the next page component renders in
 * place, and History API state keeps back/forward and scroll working. Page
 * code for routes that are not open is imported on demand.
 */
export default function Router({ initial }: { initial: View }) {
  const [urlPath, setUrlPath] = useState(initial.path);
  const [view, setView] = useState<View>(initial);
  const urlPathRef = useRef(initial.path);
  const components = useRef(new Map<string, ComponentType>([[initial.path, initial.Component]]));
  const pendingScroll = useRef<number | null>(null);
  const isFirstRender = useRef(true);

  urlPathRef.current = urlPath;

  const navigate = useCallback((url: URL) => {
    const next = resolvePath(url.pathname);
    if (!next || next === urlPathRef.current) return;

    // Remember where the visitor was, so Back returns to the same spot.
    window.history.replaceState(
      { ...(window.history.state ?? {}), scrollY: window.scrollY },
      '',
    );
    window.history.pushState({ scrollY: 0 }, '', `${next}${url.search}${url.hash}`);
    pendingScroll.current = 0;
    setUrlPath(next);
  }, []);

  // Delegate clicks so every internal link (nav, cards, previews, breadcrumbs,
  // footer) gets client-side navigation without changing each component.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(target instanceof HTMLAnchorElement)) return;
      if ((target.target && target.target !== '_self') || target.hasAttribute('download')) return;
      if (target.getAttribute('href')?.startsWith('#')) return;

      let url: URL;
      try {
        url = new URL(target.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (!resolvePath(url.pathname)) return;

      // Same document: in-page anchors keep native scrolling behaviour, and a
      // click on the current page's own link must not reload it.
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        if (!url.hash) event.preventDefault();
        return;
      }

      event.preventDefault();
      navigate(url);
    };

    // Start fetching the destination page on hover/focus, so the swap is instant.
    const onIntent = (event: Event) => {
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!target) return;
      try {
        const url = new URL((target as HTMLAnchorElement).href, window.location.href);
        if (url.origin !== window.location.origin) return;
        const path = resolvePath(url.pathname);
        if (path) preloadRoute(path);
      } catch {
        /* ignore malformed hrefs */
      }
    };

    document.addEventListener('click', onClick);
    document.addEventListener('pointerover', onIntent, { passive: true });
    document.addEventListener('focusin', onIntent);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointerover', onIntent);
      document.removeEventListener('focusin', onIntent);
    };
  }, [navigate]);

  // Back/forward: re-render from the URL and restore the saved scroll offset.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const onPopState = () => {
      const next = resolvePath(window.location.pathname) ?? '/';
      const state = window.history.state as { scrollY?: number } | null;
      pendingScroll.current = typeof state?.scrollY === 'number' ? state.scrollY : null;
      setUrlPath(next);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Metadata follows the URL immediately, even while the next chunk loads.
  useEffect(() => {
    syncDocumentHead(urlPath);
  }, [urlPath]);

  // Resolve the page component for the new URL. The previous page stays on
  // screen until it is ready, so navigation never flashes an empty shell.
  useEffect(() => {
    if (view.path === urlPath) return;

    const cached = components.current.get(urlPath);
    if (cached) {
      setView({ path: urlPath, Component: cached });
      return;
    }

    const load = routeLoaders[urlPath];
    if (!load) return;

    let cancelled = false;
    load()
      .then((mod) => {
        if (cancelled) return;
        components.current.set(urlPath, mod.default);
        setView({ path: urlPath, Component: mod.default });
      })
      .catch(() => {
        // Never leave the visitor on the wrong page: fall back to a real load.
        if (!cancelled) window.location.assign(urlPath);
      });

    return () => {
      cancelled = true;
    };
  }, [urlPath, view.path]);

  // After the new page renders: place the viewport (and keep a hard load's own
  // scroll position untouched).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const scrollTo = pendingScroll.current;
    pendingScroll.current = null;
    const hash = window.location.hash;

    const frame = requestAnimationFrame(() => {
      if (hash) {
        const id = decodeURIComponent(hash.slice(1));
        const section = document.getElementById(id);
        if (section) {
          section.scrollIntoView();
          return;
        }
      }
      window.scrollTo(0, scrollTo ?? 0);
    });

    return () => cancelAnimationFrame(frame);
  }, [view.path]);

  const Page = view.Component;
  return <Page />;
}

/** Boots the router with the page whose prerendered HTML loaded this script. */
export function mountApp(initial: View): void {
  const container = document.getElementById('root');
  if (!container) return;

  const path = resolvePath(window.location.pathname) ?? initial.path;

  createRoot(container).render(
    <StrictMode>
      <Router initial={{ path, Component: initial.Component }} />
    </StrictMode>,
  );
}

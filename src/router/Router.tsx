import { StrictMode, useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { resolvePath, routes } from './routes';
import { syncDocumentHead } from './head';

/**
 * Client-side navigation over the prerendered multi-page build.
 *
 * Each URL is still a real HTML document with its own metadata (crawlers and
 * hard loads see exactly what they saw before). Once a page is loaded, clicks
 * on internal page links are intercepted, the next page component renders in
 * place, and History API state keeps back/forward and scroll working.
 */
export default function Router({ initialPath }: { initialPath: string }) {
  const [path, setPath] = useState(initialPath);
  const pathRef = useRef(initialPath);
  const pendingScroll = useRef<number | null>(null);
  const isFirstRender = useRef(true);

  pathRef.current = path;

  const navigate = useCallback((url: URL) => {
    const next = resolvePath(url.pathname);
    if (!next || next === pathRef.current) return;

    // Remember where the visitor was, so Back returns to the same spot.
    window.history.replaceState(
      { ...(window.history.state ?? {}), scrollY: window.scrollY },
      '',
    );
    window.history.pushState({ scrollY: 0 }, '', `${next}${url.search}${url.hash}`);
    pendingScroll.current = 0;
    setPath(next);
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

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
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
      setPath(next);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // After each navigation: sync metadata, then place the viewport.
  useEffect(() => {
    syncDocumentHead(path);

    if (isFirstRender.current) {
      // A hard load keeps the browser's own scroll position.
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
  }, [path]);

  const Page = routes[path] ?? routes['/'];
  return <Page />;
}

/** Boots the router for the route whose prerendered HTML loaded this script. */
export function mountApp(): void {
  const container = document.getElementById('root');
  if (!container) return;

  createRoot(container).render(
    <StrictMode>
      <Router initialPath={resolvePath(window.location.pathname) ?? '/'} />
    </StrictMode>,
  );
}

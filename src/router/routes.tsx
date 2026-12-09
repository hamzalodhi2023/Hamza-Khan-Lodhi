import type { ComponentType } from 'react';

type PageModule = { default: ComponentType };

/**
 * Route → lazily imported page.
 *
 * Only the page whose prerendered HTML booted the app is part of the initial
 * bundle (each entry passes it to `mountApp`); the other routes are fetched as
 * soon as they are needed, which keeps the first load free of code for pages
 * the visitor may never open.
 */
export const routeLoaders: Record<string, () => Promise<PageModule>> = {
  '/': () => import('../App'),
  '/about': () => import('../pages/about/AboutPage'),
  '/experience': () => import('../pages/experience/ExperiencePage'),
  '/skills': () => import('../pages/skills/SkillsPage'),
  '/projects': () => import('../pages/projects/ProjectsPage'),
  '/credentials': () => import('../pages/credentials/CredentialsPage'),
  '/contact': () => import('../pages/contact/ContactPage'),
  '/projects/kharchflow': () => import('../pages/kharchflow/KharchFlowPage'),
  '/projects/pingoryx': () => import('../pages/pingoryx/PingoryxPage'),
};

const prefetched = new Set<string>();

/** Warm the chunk for a route the visitor is about to open. */
export function preloadRoute(path: string): void {
  if (prefetched.has(path)) return;
  const load = routeLoaders[path];
  if (!load) return;
  prefetched.add(path);
  void load();
}

/** Canonical, slash-free route for a pathname, or null when it is not a page. */
export function resolvePath(pathname: string): string | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return Object.prototype.hasOwnProperty.call(routeLoaders, clean) ? clean : null;
}

import type { ComponentType } from 'react';
import App from '../App';
import AboutPage from '../pages/about/AboutPage';
import ExperiencePage from '../pages/experience/ExperiencePage';
import SkillsPage from '../pages/skills/SkillsPage';
import ProjectsPage from '../pages/projects/ProjectsPage';
import CredentialsPage from '../pages/credentials/CredentialsPage';
import ContactPage from '../pages/contact/ContactPage';
import KharchFlowPage from '../pages/kharchflow/KharchFlowPage';

/**
 * Every prerendered page, keyed by its canonical path.
 *
 * The components are imported statically so a client-side navigation renders
 * the next page in the same frame (no loading flash). The 3D scene stays
 * lazy-loaded inside App.
 */
export const routes: Record<string, ComponentType> = {
  '/': App,
  '/about': AboutPage,
  '/experience': ExperiencePage,
  '/skills': SkillsPage,
  '/projects': ProjectsPage,
  '/credentials': CredentialsPage,
  '/contact': ContactPage,
  '/projects/kharchflow': KharchFlowPage,
};

/** Canonical, slash-free route for a pathname, or null when it is not a page. */
export function resolvePath(pathname: string): string | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return Object.prototype.hasOwnProperty.call(routes, clean) ? clean : null;
}

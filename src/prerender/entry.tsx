import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from '../App';
import AboutPage from '../pages/about/AboutPage';
import ExperiencePage from '../pages/experience/ExperiencePage';
import SkillsPage from '../pages/skills/SkillsPage';
import ProjectsPage from '../pages/projects/ProjectsPage';
import CredentialsPage from '../pages/credentials/CredentialsPage';
import ContactPage from '../pages/contact/ContactPage';
import KharchFlowPage from '../pages/kharchflow/KharchFlowPage';
import PingoryxPage from '../pages/pingoryx/PingoryxPage';

const pages: Record<string, () => ReactElement> = {
  '/': () => <App />,
  '/about': () => <AboutPage />,
  '/experience': () => <ExperiencePage />,
  '/skills': () => <SkillsPage />,
  '/projects': () => <ProjectsPage />,
  '/credentials': () => <CredentialsPage />,
  '/contact': () => <ContactPage />,
  '/projects/kharchflow': () => <KharchFlowPage />,
  '/projects/pingoryx': () => <PingoryxPage />,
};

export function renderRoute(route: string): string {
  const page = pages[route];
  if (!page) throw new Error(`No page registered for route ${route}`);
  return renderToString(page());
}

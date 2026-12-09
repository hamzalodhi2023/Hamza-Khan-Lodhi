import PageShell from '../../components/PageShell';
import PageHero from '../../components/PageHero';
import RelatedLinks from '../../components/RelatedLinks';
import Projects from '../../components/Projects';

export default function ProjectsPage() {
  return (
    <PageShell path="/projects">
      <PageHero
        eyebrow="Projects"
        title="Projects Built by Hamza Khan Lodhi"
        intro="Applications I have designed and built, including Pingoryx — a multi-tenant uptime and API monitoring SaaS — KharchFlow, a free offline-first personal finance PWA, and Rozgar Connect, a job-search concept project."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
      />

      <Projects />

      <RelatedLinks
        links={[
          { href: '/projects/pingoryx', label: 'Pingoryx case study', description: 'Monitoring engine, multi-tenant security, alerts and architecture.' },
          { href: '/projects/kharchflow', label: 'KharchFlow case study', description: 'Architecture, offline sync, features and screenshots.' },
          { href: '/skills', label: 'Technical skills', description: 'The stack behind these projects.' },
          { href: '/contact', label: 'Contact', description: 'Ask about a project or discuss an opportunity.' },
        ]}
      />
    </PageShell>
  );
}

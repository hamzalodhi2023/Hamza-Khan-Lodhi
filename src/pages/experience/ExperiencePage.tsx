import PageShell from '../../components/PageShell';
import PageHero from '../../components/PageHero';
import RelatedLinks from '../../components/RelatedLinks';
import Experience from '../../components/Experience';

export default function ExperiencePage() {
  return (
    <PageShell path="/experience">
      <PageHero
        eyebrow="Experience"
        title="Full Stack Developer Experience"
        intro="My professional experience so far: a full stack internship at Geeks of Kolachi in Karachi, working across React interfaces, backend APIs, databases and Odoo."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Experience' }]}
      />

      <Experience />

      <RelatedLinks
        links={[
          { href: '/skills', label: 'Technical skills', description: 'The stack used in this role and in personal projects.' },
          { href: '/projects', label: 'Projects', description: 'KharchFlow and other applications built outside work.' },
          { href: '/contact', label: 'Contact', description: 'Get in touch about roles or freelance work.' },
        ]}
      />
    </PageShell>
  );
}

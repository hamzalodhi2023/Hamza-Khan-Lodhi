import PageShell from '../../components/PageShell';
import PageHero from '../../components/PageHero';
import RelatedLinks from '../../components/RelatedLinks';
import Skills from '../../components/Skills';

export default function SkillsPage() {
  return (
    <PageShell path="/skills">
      <PageHero
        eyebrow="Skills"
        title="Technical Skills"
        intro="The languages, frameworks, databases and tools I use to build full stack web applications — with the areas I work in most often."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Skills' }]}
      />

      <Skills />

      <RelatedLinks
        links={[
          { href: '/projects', label: 'Projects', description: 'See these technologies applied in real applications.' },
          { href: '/experience', label: 'Experience', description: 'How the skills are used in a professional team.' },
          { href: '/about', label: 'About me', description: 'Background, interests and how I work.' },
        ]}
      />
    </PageShell>
  );
}

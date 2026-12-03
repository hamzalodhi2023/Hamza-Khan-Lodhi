import PageShell from '../../components/PageShell';
import PageHero from '../../components/PageHero';
import RelatedLinks from '../../components/RelatedLinks';
import Credentials from '../../components/Credentials';

export default function CredentialsPage() {
  return (
    <PageShell path="/credentials">
      <PageHero
        eyebrow="Credentials"
        title="Certificates & Credentials"
        intro="Education, courses and certifications that support my software engineering work, including the Sindh Police Certificate of Appreciation for complaints management system and website development."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Credentials' }]}
      />

      <Credentials />

      <RelatedLinks
        links={[
          { href: '/about', label: 'About me', description: 'How these courses connect to my day-to-day work.' },
          { href: '/skills', label: 'Technical skills', description: 'The practical stack behind the certificates.' },
          { href: '/contact', label: 'Contact', description: 'Email or WhatsApp me directly.' },
        ]}
      />
    </PageShell>
  );
}

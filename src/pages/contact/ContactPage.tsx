import PageShell from '../../components/PageShell';
import PageHero from '../../components/PageHero';
import RelatedLinks from '../../components/RelatedLinks';
import Contact from '../../components/Contact';

export default function ContactPage() {
  return (
    <PageShell path="/contact">
      <PageHero
        eyebrow="Contact"
        title="Contact Hamza Khan Lodhi"
        intro="Open to work and freelance opportunities. Email and WhatsApp are the fastest ways to reach me; this site has no contact form backend, so messages are not collected here."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <Contact />

      <RelatedLinks
        links={[
          { href: '/about', label: 'About me', description: 'Profile, background and areas of interest.' },
          { href: '/projects', label: 'Projects', description: 'What I have built, including KharchFlow.' },
          { href: '/credentials', label: 'Credentials', description: 'Certificates, courses and education.' },
        ]}
      />
    </PageShell>
  );
}

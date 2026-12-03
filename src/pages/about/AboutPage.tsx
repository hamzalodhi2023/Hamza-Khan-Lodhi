import { BookOpen, Github, Linkedin } from 'lucide-react';
import PageShell from '../../components/PageShell';
import PageHero from '../../components/PageHero';
import Section from '../../components/Section';
import RelatedLinks from '../../components/RelatedLinks';
import About from '../../components/About';
import { interests, profile } from '../../data/cv';

export default function AboutPage() {
  return (
    <PageShell path="/about">
      <PageHero
        eyebrow="About"
        title="About Hamza Khan Lodhi"
        intro="Full Stack Developer based in Karachi, Pakistan. I build modern, responsive web applications with React, Next.js, Node.js and TypeScript, and I am currently a Full Stack Developer Intern at Geeks of Kolachi."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      <About />

      <Section id="journey" label="Background" title="Background and career journey">
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
          <p>
            My work sits across the frontend and the backend: building component interfaces with
            React and Tailwind CSS, working with Node.js APIs and relational or document
            databases, and using TypeScript to keep application logic easier to maintain.
          </p>
          <p>
            At Geeks of Kolachi I work as a Full Stack Developer Intern. That role has given me
            hands-on exposure to commercial delivery practices — GitHub feature branches, pull
            request reviews, team planning and debugging alongside senior engineers — as well as
            work with Odoo modules alongside JavaScript and TypeScript projects.
          </p>
          <p>
            I am most interested in full stack web engineering, REST API design and software
            quality. I use Playwright to learn how end-to-end tests protect real user flows, and I
            keep building projects to turn the technologies I study into working software.
          </p>
        </div>
      </Section>

      <Section id="interests" label="Interests" title="Technologies and areas of interest">
        <div className="grid gap-4 sm:grid-cols-2">
          {interests.map((interest) => (
            <div
              key={interest.title}
              className="rounded-2xl border border-edge/70 bg-card/70 p-5 backdrop-blur-md"
            >
              <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                <BookOpen className="h-4 w-4 text-accent2" />
                {interest.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{interest.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-edge/70 bg-surface/60 px-4 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-accent/50 hover:text-accent"
          >
            <Github className="h-4 w-4" />
            GitHub profile
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-edge/70 bg-surface/60 px-4 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-accent/50 hover:text-accent"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn profile
          </a>
          <a
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-background transition-all hover:brightness-110"
          >
            Portfolio projects
          </a>
        </div>
      </Section>

      <RelatedLinks
        links={[
          { href: '/experience', label: 'Experience', description: 'The role, responsibilities and technical contributions.' },
          { href: '/skills', label: 'Skills', description: 'Frontend, backend, databases, testing and tools.' },
          { href: '/contact', label: 'Contact', description: 'Email, WhatsApp and social profiles.' },
        ]}
      />
    </PageShell>
  );
}

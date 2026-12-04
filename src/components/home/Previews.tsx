import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import Section from '../Section';
import { about, certificates, education, experiences, profile, projects, skillGroups } from '../../data/cv';

const previewGroups = ['Frontend', 'Backend', 'Databases'];

function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-xl border border-edge/70 bg-surface/60 px-4 py-2.5 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </a>
  );
}

export function AboutPreview() {
  const currentRole = experiences[0];
  return (
    <Section id="about" label="01. About me" title="Full stack engineer building software people actually use">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="text-base leading-relaxed text-muted sm:text-[17px]">{about.paragraphs[0]}</p>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-[17px]">
            Currently a {currentRole.role} at {currentRole.company}, working across React,
            Next.js, Node.js, TypeScript and Odoo. I care about maintainable code, clear data
            models and interfaces that stay usable on small screens.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {['React', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'MySQL', 'Odoo'].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-edge/70 bg-surface/60 px-3 py-1 font-mono text-xs text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <MoreLink href="/about" label="Read the full profile" />
            <MoreLink href="/skills" label="See technical skills" />
          </div>
        </div>

        <ul className="grid gap-4 rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">Based in</span>
              <span className="mt-1 block text-sm font-medium text-foreground">{profile.location}</span>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">Currently</span>
              <span className="mt-1 block text-sm font-medium text-foreground">
                {currentRole.role} · {currentRole.company}
              </span>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">Focus</span>
              <span className="mt-1 block text-sm font-medium text-foreground">
                Full stack web applications, REST APIs and responsive UI
              </span>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <Github className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">Availability</span>
              <span className="mt-1 block text-sm font-medium text-foreground">{profile.availability}</span>
            </div>
          </li>
        </ul>
      </div>
    </Section>
  );
}

export function SkillsPreview() {
  return (
    <Section id="skills" label="02. Skills" title="The tools I build with">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups
          .filter((group) => previewGroups.includes(group.category))
          .map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-edge/70 bg-card/70 p-5 backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-foreground">{group.category}</h3>
                <span className="font-mono text-xs text-muted">
                  {String(group.skills.length).padStart(2, '0')}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.slice(0, 5).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-edge/60 bg-surface/60 px-2.5 py-1 text-xs font-medium text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
      </div>
      <div className="mt-7">
        <MoreLink href="/skills" label="Explore all skill categories" />
      </div>
    </Section>
  );
}

export function ExperiencePreview() {
  return (
    <Section id="experience" label="03. Experience" title="Where I am building right now">
      <div className="space-y-8">
        {experiences.map((exp) => (
          <article
            key={exp.role}
            className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-foreground sm:text-xl">
                  {exp.role}
                </h3>
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  <Building2 className="h-3.5 w-3.5" />
                  {exp.company}
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </div>
              <div className="text-left sm:text-right">
                <span className="font-mono text-xs text-muted">{exp.period}</span>
                <p className="mt-1 flex items-center gap-1 font-mono text-xs text-muted sm:justify-end">
                  <MapPin className="h-3 w-3" />
                  {exp.location}
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-3">
              {exp.points.slice(0, 2).map((point, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        <MoreLink href="/experience" label="Read the full experience" />
        <MoreLink href="/skills" label="Related skills" />
      </div>
    </Section>
  );
}

const PREVIEW_SUMMARIES: Record<string, string> = {
  KharchFlow:
    'An offline-first personal finance PWA with budgets, bills, savings goals and analytics, built on React 19 and Supabase.',
  'Rozgar Connect':
    'A job-search concept with responsive React interfaces, Redux Toolkit state and JWT-based auth flows.',
};

export function ProjectsPreview() {
  return (
    <Section id="projects" label="04. Projects" title="Selected work">
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="group flex flex-col rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">{project.name}</h3>
                <p className="mt-1 font-mono text-xs text-accent">{project.tagline}</p>
              </div>
              <span className="rounded-full border border-edge/60 bg-surface/60 px-2.5 py-1 text-[11px] font-medium text-muted">
                {project.status}
              </span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {PREVIEW_SUMMARIES[project.name] ?? project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-edge/60 bg-surface/60 px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-edge/60 pt-4">
              {project.slug && (
                <a
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-background hover:brightness-110"
                >
                  Case study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-edge/70 px-3 py-1.5 text-xs font-semibold text-foreground hover:border-accent/50 hover:text-accent"
                >
                  Live demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-7">
        <MoreLink href="/projects" label="See every project" />
      </div>
    </Section>
  );
}

export function CredentialsPreview() {
  const highlights = certificates.slice(0, 3);
  return (
    <Section id="credentials" label="05. Credentials" title="Certificates and education">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-wider text-accent">
            <GraduationCap className="h-4 w-4" />
            Education
          </h3>
          <ul className="mt-4 space-y-3">
            {education.map((item) => (
              <li
                key={item.degree}
                className="rounded-xl border border-edge/70 bg-card/70 p-4 backdrop-blur-md"
              >
                <p className="font-display text-sm font-semibold text-foreground">{item.degree}</p>
                <p className="mt-1 text-xs text-muted">{item.institution}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-wider text-accent">
            <Sparkles className="h-4 w-4" />
            Selected certificates
          </h3>
          <ul className="mt-4 space-y-2.5">
            {highlights.map((certificate) => (
              <li key={certificate.title}>
                <a
                  href={certificate.url}
                  target={certificate.url.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-edge/60 bg-surface/50 p-4 transition-colors hover:border-accent/40"
                >
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{certificate.title}</span>
                    <span className="mt-0.5 block font-mono text-[11px] text-muted">{certificate.issuer}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-7">
        <MoreLink href="/credentials" label="View all credentials" />
      </div>
    </Section>
  );
}

export function ContactPreview() {
  return (
    <Section id="contact" label="06. Contact" title="Let's build something together">
      <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md sm:p-8">
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          I am open to work and freelance opportunities. The fastest ways to reach me are email
          and WhatsApp — no forms, no automated replies.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            <Mail className="h-4 w-4" />
            {profile.email}
          </a>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-edge/70 bg-surface/60 px-5 py-3 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
          >
            WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <MoreLink href="/contact" label="Contact details" />
        </div>
      </div>
    </Section>
  );
}

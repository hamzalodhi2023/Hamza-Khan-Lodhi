import Section from './Section';
import { skillGroups, marqueeSkills } from '../data/cv';

const SKILL_NOTES: Record<string, string> = {
  Languages:
    'JavaScript (ES6+) and TypeScript are the base for both the frontend and backend work I do, including typed API contracts and shared Zod schemas.',
  Frontend:
    'React and Next.js for application interfaces, with Tailwind CSS for layout and styling, TanStack Query for server state and Redux Toolkit where global client state is needed.',
  Backend:
    'Node.js and Express for REST APIs, Prisma and Drizzle ORM for data access, Zod for validation and Hybrid Auth for authentication flows.',
  Databases:
    'MongoDB and MySQL for application data, from document models to relational schemas used by full stack projects.',
  'Testing & CI/CD':
    'Playwright for end-to-end browser tests, with GitHub Actions and CI/CD pipeline concepts for automated checks.',
  'Tools & Mobile':
    'Daily work with Git and GitHub, VS Code and Cursor, plus React Native and Expo for mobile experiments and Odoo ERP for business applications.',
  'Operating Systems':
    'Development on both Windows and Linux environments.',
};

export default function Skills() {
  return (
    <Section id="skills" label="02. Skills" title="Full stack skills: React, Next.js &amp; Node.js">
      {/* Marquee strip */}
      <div className="relative mb-10 overflow-hidden rounded-2xl border border-edge/70 bg-surface/50 py-4 backdrop-blur-md">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee gap-8 pr-8">
          {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
            <span key={i} className="flex shrink-0 items-center gap-2 font-mono text-sm text-muted">
              <span className="h-1 w-1 rounded-full bg-accent" />
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="group rounded-2xl border border-edge/70 bg-card/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-foreground">
                {group.category}
              </h3>
              <span className="font-mono text-xs text-muted">
                {String(group.skills.length).padStart(2, '0')}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {SKILL_NOTES[group.category]}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-edge/60 bg-surface/60 px-2.5 py-1 text-xs font-medium text-muted transition-colors group-hover:border-accent/25 group-hover:text-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

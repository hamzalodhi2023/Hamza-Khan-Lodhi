import { ArrowRight } from 'lucide-react';

type Link = { href: string; label: string; description: string };

/** Cross-links between the dedicated pages, used at the bottom of each page. */
export default function RelatedLinks({ links }: { links: Link[] }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20" aria-labelledby="related-heading">
      <h2 id="related-heading" className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
        Continue exploring
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="group rounded-2xl border border-edge/70 bg-card/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
          >
            <span className="flex items-center justify-between gap-3 font-display text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
              {link.label}
              <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-muted">{link.description}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

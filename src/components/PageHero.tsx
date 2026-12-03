import type { ReactNode } from 'react';

export type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  crumbs: Crumb[];
  children?: ReactNode;
};

/** Page-level hero with the single H1, breadcrumbs and a short introduction. */
export default function PageHero({ eyebrow, title, intro, crumbs, children }: Props) {
  return (
    <section className="relative overflow-hidden pt-28 pb-4 sm:pt-32">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                {crumb.href ? (
                  <a href={crumb.href} className="transition-colors hover:text-accent">
                    {crumb.label}
                  </a>
                ) : (
                  <span className="text-accent" aria-current="page">
                    {crumb.label}
                  </span>
                )}
                {index < crumbs.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>

        <p className="mt-8 font-mono text-xs uppercase tracking-[0.25em] text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-4xl font-display text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>
        <div className="section-line mt-8" aria-hidden="true" />
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

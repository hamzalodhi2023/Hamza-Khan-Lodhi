import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CloudOff,
  Database,
  Github,
  Globe2,
  Layers,
  LockKeyhole,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CustomCursor from '../../components/CustomCursor';
import Section from '../../components/Section';
import { useTheme } from '../../lib/useTheme';

// React 18 does not forward the camelCase `fetchPriority` prop (it warns and
// drops it). Spreading the lowercase attribute keeps fetchpriority="high" in
// the rendered HTML, matching the preload hint in projects/kharchflow/index.html.
const imgPriority = { fetchpriority: 'high' };

const FEATURE_GROUPS = [
  {
    title: 'Track every movement',
    icon: Wallet,
    items: [
      'Income and expense tracking with categories and notes',
      'Multiple cash, bank and wallet accounts with live balances',
      'Transfers between your own accounts without counting as income or spending',
      'Fifteen default categories plus custom categories with colours and icons',
    ],
  },
  {
    title: 'Plan the month ahead',
    icon: ReceiptText,
    items: [
      'Category or total-spending budgets with progress and overspend alerts',
      'Recurring transactions for regular income and bills',
      'Savings goals with contributions and progress tracking',
      'Bill tracking with due dates and reminders',
    ],
  },
  {
    title: 'Understand the numbers',
    icon: BarChart3,
    items: [
      'Dashboard summary of balance, income, expenses and budget usage',
      'Analytics for monthly trends, category breakdowns and top spending categories',
      'Date-range reports and CSV export for offline analysis',
      'In-app notifications, with optional browser notifications',
    ],
  },
  {
    title: 'Use it anywhere',
    icon: CloudOff,
    items: [
      'Offline-first PWA with a per-user IndexedDB mirror and a persistent outbox',
      'Installable on desktop and mobile from the browser',
      'Responsive layout for small screens and desktop',
      'Multiple built-in themes, 15 languages and right-to-left layouts',
    ],
  },
];

const STACK = [
  {
    area: 'Frontend',
    items: 'React 19, TypeScript (strict), Vite 6, Tailwind CSS v4, React Router',
  },
  {
    area: 'Data fetching & forms',
    items: 'TanStack Query, React Hook Form, Zod, shared validation package',
  },
  {
    area: 'Charts & UI',
    items: 'Recharts, Lucide icons, Sonner toasts, CSS-variable themes',
  },
  {
    area: 'Backend',
    items: 'Supabase Postgres, Supabase Auth, PostgREST, Row Level Security',
  },
  {
    area: 'Server logic',
    items: 'Postgres functions and triggers, Supabase Edge Functions (Deno)',
  },
  {
    area: 'Offline & PWA',
    items: 'IndexedDB stores, persisted outbox, service worker, web app manifest',
  },
  {
    area: 'Quality',
    items: 'Vitest, Testing Library, fake-indexeddb, live RLS and finance verification scripts',
  },
];

const CHALLENGES = [
  {
    challenge: 'Offline writes could be applied twice',
    solution:
      'Every queued row keeps a client-generated ID. Replaying an insert whose duplicate-key response says the row already exists is treated as success, so retries are idempotent instead of creating duplicates.',
  },
  {
    challenge: 'A sync could bring deleted rows back',
    solution:
      'Deletes leave a tombstone in IndexedDB, and the pull step never overwrites a row that has a pending operation or a tombstone. Failed operations stay in the outbox and are reported rather than dropped silently.',
  },
  {
    challenge: 'Transfers must not distort income or spending',
    solution:
      'A transfer is stored as a single row with a source account and a destination account, so it can never be counted as income or an expense. Balances are derived from opening balance plus movements instead of cached totals.',
  },
  {
    challenge: 'The browser must not decide who owns a row',
    solution:
      'Row Level Security covers every table, ownership helper functions guard related records, and triggers re-check account/category consistency on write. The client only ever uses the publishable key — no service-role key ships to the browser.',
  },
  {
    challenge: 'Offline users still need the route they never opened',
    solution:
      'A build-time Vite plugin reads the real build output and writes the complete precache list into the service worker, so pages and chunks fetched once stay available offline.',
  },
  {
    challenge: 'Overlapping budgets and concurrent writes',
    solution:
      'Budgets that overlap the same scope are rejected by a Postgres GiST exclusion constraint, which keeps the rule true even under concurrent requests rather than relying on a client-side check.',
  },
];

const SCREENSHOTS = [
  {
    src: '/images/projects/kharchflow-features.webp',
    alt: 'KharchFlow feature grid showing accounts, budgets, analytics, neutral transfers, custom categories and CSV exports, followed by the monthly budget section.',
    width: 806,
    height: 800,
    caption: 'Feature overview on the public landing page.',
  },
  {
    src: '/images/projects/kharchflow-mobile.webp',
    alt: 'KharchFlow mobile landing page showing the same headline, sign-up and sign-in buttons, offline support points and the dashboard preview stacked vertically.',
    width: 376,
    height: 787,
    caption: 'The same page on a 390 px wide viewport.',
  },
];

export default function KharchFlowPage() {
  const { theme, toggle } = useTheme();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        Skip to project content
      </a>

      <div className="pointer-events-none fixed inset-0 -z-20 grid-bg opacity-[0.35]" aria-hidden="true" />
      <div
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent"
        aria-hidden="true"
      />

      <CustomCursor />
      <Navbar theme={theme} toggleTheme={toggle} path="/projects/kharchflow" />

      <main id="main-content">
        {/* Hero */}
        <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <a href="/" className="transition-colors hover:text-accent">
                      Home
                    </a>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <a href="/projects" className="transition-colors hover:text-accent">
                      Projects
                    </a>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li className="text-accent" aria-current="page">
                    KharchFlow
                  </li>
                </ol>
              </nav>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-edge/70 bg-surface/60 px-3 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="font-mono text-xs text-muted">
                  Full Stack Web Application · Live
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
                KharchFlow
              </h1>
              <p className="mt-3 font-display text-xl font-semibold text-accent sm:text-2xl">
                Every rupee, accounted for.
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                A free, offline-first personal finance and expense tracking application.
                KharchFlow brings accounts, income, spending, budgets, bills, recurring
                payments and savings goals into one workspace — and keeps working when the
                connection does not.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="https://kharchflow.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-background shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:brightness-110 active:scale-95"
                >
                  Live demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/hamzalodhi2023/KharchFlow"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-edge/70 bg-surface/60 px-5 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent active:scale-95"
                >
                  <Github className="h-4 w-4" />
                  Source code
                </a>
                <a
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-muted transition-colors hover:text-accent"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All projects
                </a>
              </div>

              <dl className="mt-9 grid gap-3 border-t border-edge/60 pt-6 font-mono text-xs text-muted sm:grid-cols-2">
                <div>
                  <dt className="uppercase tracking-wider text-muted/70">Platform</dt>
                  <dd className="mt-1 text-foreground">Web app + installable PWA</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-muted/70">Data &amp; auth</dt>
                  <dd className="mt-1 text-foreground">Supabase Postgres with RLS</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-muted/70">Client</dt>
                  <dd className="mt-1 text-foreground">React 19 · TypeScript</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-muted/70">Live at</dt>
                  <dd className="mt-1">
                    <a
                      href="https://kharchflow.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent transition-colors hover:underline"
                    >
                      kharchflow.vercel.app
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <figure className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/20 via-accent2/10 to-transparent blur-2xl" aria-hidden="true" />
              <img
                src="/images/projects/kharchflow-desktop.webp"
                alt="KharchFlow landing page with the headline Every rupee, accounted for, sign-up buttons and a dashboard preview showing a sample balance of Rs 245,300."
                width={806}
                height={837}
                loading="eager"
                decoding="async"
                {...imgPriority}
                className="relative w-full rounded-2xl border border-edge/70 bg-surface/60 object-cover object-top shadow-2xl shadow-black/30"
              />
              <figcaption className="mt-3 text-center font-mono text-[11px] text-muted">
                Public landing page · sample data preview
              </figcaption>
            </figure>
          </div>
        </section>

        <Section id="overview" label="01. Overview" title="What KharchFlow is">
          <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
            <p>
              KharchFlow is a multi-user personal finance application built with a React 19
              client and a Supabase backend. It is free to use, installable as a PWA, and
              designed to keep working offline after the first successful visit.
            </p>
            <p>
              The app keeps every account, transaction, budget, bill, recurring schedule and
              savings goal in one place, then derives balances and reports from those records
              instead of storing cached totals. That keeps transfers neutral and keeps the
              numbers consistent when records change.
            </p>
            <p>
              The interface is responsive, ships with multiple themes, and is translated into
              15 languages, including right-to-left layouts for Arabic, Persian and Urdu.
            </p>
          </div>
        </Section>

        <Section id="problem" label="02. Problem & motivation" title="Why it exists">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-accent" />
                Personal finance, without the spreadsheet
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Spending usually ends up split across bank apps, notes and spreadsheets that
                each show one slice of the picture. KharchFlow&apos;s goal is a single private
                workspace where accounts, budgets, bills and goals can be read together
                without a subscription.
              </p>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <CloudOff className="h-4 w-4 text-accent2" />
                Built for unreliable connections
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The app treats offline as a normal state, not an error page. Records are kept
                in a per-user IndexedDB database and replayed through an outbox when the
                connection returns, while the server remains the source of truth.
              </p>
            </div>
          </div>
        </Section>

        <Section id="features" label="03. Features" title="What it does">
          <div className="grid gap-5 sm:grid-cols-2">
            {FEATURE_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md transition-all duration-300 hover:border-accent/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-edge/70 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Section>

        <Section id="stack" label="04. Technology" title="Stack and tooling">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <Layers className="h-4 w-4 text-accent" />
                What it is built with
              </h3>
              <dl className="mt-5 space-y-4">
                {STACK.map((row) => (
                  <div key={row.area} className="border-b border-edge/50 pb-4 last:border-0 last:pb-0">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {row.area}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{row.items}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <Database className="h-4 w-4 text-accent2" />
                  Data model
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Normalised Postgres tables for profiles, accounts, categories,
                  transactions, budgets, recurring transactions, savings goals, bills and bill
                  payments. Money uses <code className="font-mono text-foreground">NUMERIC(14,2)</code>,
                  IDs are UUIDs, and timestamps are timezone-aware. The schema lives in
                  numbered Supabase migrations.
                </p>
              </div>
              <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <Smartphone className="h-4 w-4 text-accent" />
                  Delivery
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  The client is a static Vite build hosted on Vercel, with Supabase providing
                  the database, authentication and API. The service worker precaches the app
                  shell and every built chunk, so routes visited once online remain available
                  offline.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="architecture" label="05. Architecture" title="How it is put together">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <Globe2 className="h-4 w-4 text-accent" />
                  Client and data flow
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Routes are lazily loaded and each feature owns its page, hooks and services.
                  TanStack Query handles server state and cache invalidation, React Hook Form
                  handles form state, and shared Zod schemas validate input on the client and
                  in the database-facing layer. A typed Supabase client is generated from the
                  live schema.
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  The database is the authorization boundary
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Row Level Security is enabled on every application table, with ownership
                  helper functions and triggers that re-check related records. Analytics,
                  totals and budget progress are computed by Postgres functions, and the
                  browser never sends a trusted user ID — the database reads it from the
                  session.
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <Wallet className="h-4 w-4 text-accent" />
                  A money model without cached totals
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Account balances come from the opening balance plus income, expenses and
                  transfers. Budget spend is recalculated from the expense rows inside the
                  budget window. Transfers are stored as one row with both accounts, so they
                  are atomic and never inflate income or spending.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <CloudOff className="h-4 w-4 text-accent2" />
                  Offline-first synchronization
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Each signed-in user gets a separate IndexedDB database. Writes are applied
                  locally and appended to a persisted outbox, which is replayed oldest-first
                  when the network returns. Client-generated IDs make retries idempotent,
                  tombstones stop deleted rows from being pulled back, and pull never
                  overwrites a row with a pending operation. Failed operations are kept and
                  surfaced instead of being discarded.
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <Smartphone className="h-4 w-4 text-accent2" />
                  PWA and offline delivery
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  A Vite plugin reads the real build output and writes every JS, CSS, font and
                  image path into the service worker&apos;s precache list. The worker itself is
                  static-only, and the install prompt adapts to Chromium, Safari and iOS with
                  manual instructions where needed.
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <Globe2 className="h-4 w-4 text-accent2" />
                  Languages, themes and SEO
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Fifteen message catalogues cover the app, including RTL layouts for Arabic,
                  Persian and Urdu. Themes are CSS variables, so switching does not reload the
                  page. The public landing and about pages are prerendered with React&apos;s
                  server renderer during the build, each with its own title, description and
                  structured data.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="challenges" label="06. Engineering notes" title="Technical challenges and solutions">
          <div className="grid gap-5 sm:grid-cols-2">
            {CHALLENGES.map((item) => (
              <div
                key={item.challenge}
                className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md transition-all duration-300 hover:border-accent/40"
              >
                <h3 className="flex gap-3 font-display text-base font-semibold text-foreground">
                  <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-accent2" />
                  {item.challenge}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.solution}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="screenshots" label="07. Screenshots" title="The live application">
          <div className="grid gap-8 lg:grid-cols-[1.6fr_0.9fr] lg:items-start">
            {SCREENSHOTS.map((shot) => (
              <figure key={shot.src} className="min-w-0">
                <div className="overflow-hidden rounded-2xl border border-edge/70 bg-card/70 backdrop-blur-md">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[11px] text-muted">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
            Captured from the public landing page at kharchflow.vercel.app. The dashboard
            panel on the page is the app&apos;s sample data preview, not a signed-in account.
          </p>
        </Section>

        <Section id="links" label="08. Links" title="Try it or read the code">
          <div className="grid gap-5 sm:grid-cols-2">
            <a
              href="https://kharchflow.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Live demo</p>
                <p className="mt-2 font-display text-lg font-semibold text-foreground group-hover:text-accent">
                  kharchflow.vercel.app
                </p>
                <p className="mt-2 text-sm text-muted">Open the free app and create an account.</p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-accent" />
            </a>

            <a
              href="https://github.com/hamzalodhi2023/KharchFlow"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Repository</p>
                <p className="mt-2 font-display text-lg font-semibold text-foreground group-hover:text-accent">
                  github.com/hamzalodhi2023/KharchFlow
                </p>
                <p className="mt-2 text-sm text-muted">
                  React client, shared package and Supabase migrations.
                </p>
              </div>
              <Github className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-accent" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-5">
            <a
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:underline"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
              Back to all projects
            </a>
            <a
              href="/projects/pingoryx"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:underline"
            >
              Read the Pingoryx case study
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/skills"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:underline"
            >
              Technical skills
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}

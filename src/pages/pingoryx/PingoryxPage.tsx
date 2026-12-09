import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  CheckCircle2,
  Database,
  Github,
  Globe2,
  KeyRound,
  Layers,
  LockKeyhole,
  Radio,
  Server,
  ShieldCheck,
  Timer,
  Users,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CustomCursor from '../../components/CustomCursor';
import Section from '../../components/Section';
import { useTheme } from '../../lib/useTheme';

const FEATURES = [
  {
    title: 'Monitors and checks',
    icon: Activity,
    items: [
      'HTTP and HTTPS monitors with GET, POST, PUT, PATCH, DELETE and HEAD methods',
      'Check intervals from 30 seconds to 24 hours, with a 1–30 second timeout setting',
      'Expected status code, optional JSON response assertions and latency warnings',
      'Custom headers, request body and bearer, API-key or basic authentication',
      'Pause, resume, edit, delete and "check now" from the dashboard',
    ],
  },
  {
    title: 'Incidents and health',
    icon: AlertTriangle,
    items: [
      'Two consecutive failed checks open one incident for that monitor',
      'Two consecutive successful checks resolve it and record the outage duration',
      'Status is derived from worker-written check counters, not from incident rows',
      'Stale checks are shown as unknown instead of a misleading up or down badge',
      'An acknowledge action records that a person saw the incident',
    ],
  },
  {
    title: 'Alerts and notifications',
    icon: Bell,
    items: [
      'Queued down and recovery alerts, delivered by the worker, not the browser',
      'Email through Resend when the worker secrets are configured',
      'Webhook delivery with no third-party account, validated by the SSRF guard',
      'Per-user preferences, an alert email override and recent delivery history',
      'Every attempt is logged as sent, failed or skipped',
    ],
  },
  {
    title: 'Analytics and history',
    icon: BarChart3,
    items: [
      'Uptime as successful checks divided by total checks in the selected window',
      'Average, minimum and maximum response time, hourly or daily buckets',
      'Per-monitor breakdown and incident counts for the same range',
      'Check history for each monitor with status, code, latency and error text',
      'Clear-history action for one monitor, separate from incidents and alerts',
    ],
  },
  {
    title: 'Public status pages',
    icon: Globe2,
    items: [
      'Create pages with a name, slug, description and public or private visibility',
      'Select which monitors appear as services on the page',
      'Public read-only view with uptime for 24 hours and incidents from 30 days',
      'No URLs with paths, headers or request bodies are exposed',
      'Marked noindex so customer service names stay out of search results',
    ],
  },
  {
    title: 'Teams and workspaces',
    icon: Users,
    items: [
      'Personal or organization workspaces with an owner, admin, member or viewer role',
      'Email invitations with a single-use token and an expiry date',
      'Role-based management of members, invitations and status pages',
      'Workspace switching, leaving a workspace and a guard against deleting the last owner',
      'Every record is scoped to one workspace',
    ],
  },
];

const STACK = [
  {
    area: 'Frontend',
    items: 'React 19, TypeScript, Vite 8, React Router 7, Tailwind CSS v4, Recharts, Lucide icons',
  },
  {
    area: 'Authentication',
    items: 'Clerk (sign-in, sign-up, session JWT) with Supabase third-party auth',
  },
  {
    area: 'Data and API',
    items: 'Supabase PostgreSQL, PostgREST, Row Level Security, SQL functions and triggers',
  },
  {
    area: 'Worker',
    items: 'Supabase Edge Function (Deno), pg_cron and pg_net scheduling',
  },
  {
    area: 'Notifications',
    items: 'Resend HTTP API (optional) and outbound webhooks',
  },
  {
    area: 'Validation and quality',
    items: 'Zod schemas, Vitest, oxlint, TypeScript project build, prerender and SEO verification scripts',
  },
  {
    area: 'Hosting',
    items: 'Vercel for the static client, Supabase for data, functions and scheduling',
  },
];

const CHALLENGES = [
  {
    challenge: 'Clerk user IDs are not UUIDs',
    solution:
      'The first schema used uuid identity columns written for Supabase Auth. Clerk IDs are strings such as user_2abc, and auth.uid() returns NULL for them, so every policy denied access. Migration 015 retypes the identity columns to text and the policies read the verified sub claim from auth.jwt() instead.',
  },
  {
    challenge: 'Two cron runs could check the same monitor',
    solution:
      'claim_due_monitors() leases due rows with FOR UPDATE SKIP LOCKED and pushes next_check 90 seconds forward in the same statement. A second worker run receives different rows, so one check is recorded once.',
  },
  {
    challenge: 'A retried alert could email the team twice',
    solution:
      'Alerts are claimed with a five-minute lease, the queue has a unique index on incident and event, and each email uses a per-alert, per-recipient idempotency key. A recovery alert cannot be queued twice for the same incident.',
  },
  {
    challenge: 'A resolved incident is not proof of recovery',
    solution:
      'The UI derives health only from consecutive_failures and consecutive_successes, which the worker writes. Acknowledging an incident cannot hide a monitor that is still failing, and a stale last check is shown as unknown.',
  },
  {
    challenge: 'A public status page must not leak the API surface',
    solution:
      'Public data comes from one narrow SQL function that returns the page, service host, status, uptime and incident summaries. It never returns monitor paths, headers or request bodies, and the page sets a noindex directive.',
  },
  {
    challenge: 'Email cannot be promised before it is configured',
    solution:
      'Without RESEND_API_KEY and ALERT_FROM_EMAIL the worker records the attempt as skipped and leaves the alert pending instead of marking it sent. The notifications page states the limitation, and the delivery table shows every skipped attempt.',
  },
];

export default function PingoryxPage() {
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
      <Navbar theme={theme} toggleTheme={toggle} path="/projects/pingoryx" />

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
                    Pingoryx
                  </li>
                </ol>
              </nav>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-edge/70 bg-surface/60 px-3 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="font-mono text-xs text-muted">
                  Full Stack SaaS · Uptime &amp; API Monitoring · Live
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Pingoryx
              </h1>
              <p className="mt-3 font-display text-xl font-semibold text-accent sm:text-2xl">
                Know when your API breaks, not hours later.
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                A multi-tenant uptime and API monitoring platform. Pingoryx checks HTTP
                endpoints on a schedule, records the real status code and latency, opens an
                incident after repeated failures, and alerts the team. Every workspace sees
                only its own data, enforced in the database.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="https://pingoryx.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-background shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:brightness-110 active:scale-95"
                >
                  Live demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/hamzalodhi2023/Pingoryx"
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
                  <dt className="uppercase tracking-wider text-muted">Platform</dt>
                  <dd className="mt-1 text-foreground">Multi-tenant SaaS · web app</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-muted">Data &amp; auth</dt>
                  <dd className="mt-1 text-foreground">Supabase Postgres with RLS · Clerk</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-muted">Checks</dt>
                  <dd className="mt-1 text-foreground">HTTP/HTTPS · every 30s to 24h</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-muted">Live at</dt>
                  <dd className="mt-1">
                    <a
                      href="https://pingoryx.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent transition-colors hover:underline"
                    >
                      pingoryx.vercel.app
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <figure className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/20 via-accent2/10 to-transparent blur-2xl" aria-hidden="true" />
              <img
                src="/images/projects/pingoryx-desktop.webp"
                alt="Pingoryx public landing page with the headline Know when your API breaks, not hours later, Start monitoring free and View features buttons, and a panel explaining how a check becomes an incident."
                width={1200}
                height={833}
                loading="eager"
                decoding="async"
                {...({ fetchpriority: 'high' } as { fetchpriority: 'high' })}
                className="relative w-full rounded-2xl border border-edge/70 bg-surface/60 object-cover object-top shadow-2xl shadow-black/30"
              />
              <figcaption className="mt-3 text-center font-mono text-[11px] text-muted">
                Captured from the public landing page at pingoryx.vercel.app
              </figcaption>
            </figure>
          </div>
        </section>

        <Section id="overview" label="01. Overview" title="What Pingoryx is">
          <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
            <p>
              Pingoryx is an uptime and API monitoring platform for small teams. A workspace
              registers its HTTP endpoints, and a background worker checks them on their own
              schedules, writes every result, and opens an incident when an endpoint keeps
              failing. The dashboard shows current health, uptime, latency and incident
              history, and a public status page can share a read-only view with customers.
            </p>
            <p>
              The product is built as a multi-tenant SaaS. Authentication is handled by Clerk,
              data lives in Supabase PostgreSQL, and authorization is enforced by Row Level
              Security rather than by the browser. Monitoring runs on a scheduled Supabase
              Edge Function, so checks continue when nobody has the dashboard open.
            </p>
            <p>
              The live site is deployed and reachable. Email alerts are implemented but need
              the worker email secrets before they can leave the system; this case study
              marks that boundary instead of implying a verified inbox delivery.
            </p>
          </div>
        </Section>

        <Section id="problem" label="02. Problem statement" title="Why it exists">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <AlertTriangle className="h-4 w-4 text-accent" />
                Failures are found by users first
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                A broken endpoint usually looks healthy in a browser tab that loaded hours
                ago. Without an external check, a team learns about an outage from a customer
                report or a failed deploy, long after the first failed request.
              </p>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <CheckCircle2 className="h-4 w-4 text-accent2" />
                Dashboards often invent their numbers
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Pingoryx is built on real checks: stored status codes, response times and pass
                or fail results. Uptime is a count of recorded checks, and a monitor with no
                checks reports "No data" instead of a perfect score.
              </p>
            </div>
          </div>
        </Section>

        <Section id="goals" label="03. Project goals" title="What the build had to achieve">
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              'Check real HTTP endpoints from the server on a per-monitor schedule.',
              'Record every result so uptime, latency and history can be recalculated.',
              'Open one incident per outage and resolve it only after real recovery.',
              'Keep each workspace fully isolated in the database, not just in the UI.',
              'Deliver alerts without requiring an open browser tab.',
              'Keep the core product usable on free tiers, and say so where a limit exists.',
              'Give customers a public status page that exposes no internal details.',
              'Make the read-only marketing pages static and indexable.',
            ].map((goal) => (
              <li
                key={goal}
                className="flex gap-3 rounded-2xl border border-edge/70 bg-card/70 p-5 text-sm leading-relaxed text-muted backdrop-blur-md"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="role" label="04. Role and responsibilities" title="What I built">
          <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
            <p>
              I designed and built the project end to end as the only developer. That covered
              the PostgreSQL schema and its numbered migrations, the Row Level Security
              policies, the SQL functions that own monitor state and incident transitions, and
              the Deno monitoring worker with its SSRF guard and alert delivery.
            </p>
            <p>
              On the product side I built the React dashboard, the monitor editor, incident
              and analytics views, status-page management, team invitations and the
              notification settings. I also wrote the Vitest suites for validation, SSRF
              rules, alert email rendering, worker privileges, health derivation and schema
              invariants, and set up the build and prerender pipeline for the public pages.
            </p>
            <p>
              Deployment work included the Supabase project, the Clerk integration, the
              scheduled worker and the Vercel client. I used documentation and source
              inspection to verify behaviour; the sections below separate what is implemented
              from what still needs configuration.
            </p>
          </div>
        </Section>

        <Section id="features" label="05. Key features" title="What it does today">
          <div className="grid gap-5 sm:grid-cols-2">
            {FEATURES.map((group) => {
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

          <div className="mt-6 rounded-2xl border border-warning/30 bg-warning/5 p-5 text-sm leading-relaxed text-warning">
            <p className="font-semibold">Implementation status</p>
            <p className="mt-2">
              Implemented: monitoring, check history, incidents, analytics, status pages,
              workspaces, invitations, webhooks and the alert queue. Requires configuration:
              email delivery, which needs a Resend key and a verified sender in the worker
              secrets. Not implemented: SMS, billing, paid plans and custom status-page
              domains. Email delivery was not verified against a live inbox.
            </p>
          </div>
        </Section>

        <Section id="architecture" label="06. System architecture" title="How the pieces fit">
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Client</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                React app on Vercel
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Static Vite build. Clerk supplies the session, and the Supabase client sends
                its JWT with every request. The browser uses only the publishable key.
              </p>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Data</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                Supabase Postgres
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Row Level Security, workspace helpers, SECURITY DEFINER functions and
                triggers. PostgREST exposes tables and RPCs under the caller's identity.
              </p>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Worker</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                Edge Function + cron
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                pg_cron calls pg_net every 30 seconds. The worker claims due monitors with the
                service role, performs the checks and queues alerts.
              </p>
            </div>
          </div>

          <figure className="mt-8">
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <ol className="grid gap-3 text-sm text-muted sm:grid-cols-2 lg:grid-cols-3">
                {[
                  'Browser: React dashboard with a Clerk session token',
                  'Supabase: PostgREST + RLS decides every read and write',
                  'pg_cron: calls the worker every 30 seconds',
                  'Worker: claims due monitors and validates each URL',
                  'Worker: sends the HTTP request and records the result',
                  'SQL: updates counters, opens or resolves an incident',
                  'Queue: one alert row per incident transition',
                  'Worker: delivers webhook or email and logs the result',
                  'Public page: narrow RPC with no internal details',
                ].map((step, index) => (
                  <li key={step} className="flex gap-3 rounded-xl border border-edge/50 bg-surface/40 p-3">
                    <span className="font-mono text-[11px] text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <figcaption className="mt-3 font-mono text-[11px] text-muted">
              Check and alert flow, from the scheduled job to the delivery log.
            </figcaption>
          </figure>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
            The database is the only authority. The client never writes monitor status,
            incidents or delivery results, and the worker never trusts a client-supplied
            workspace identifier: it receives the organization from the claimed row.
          </p>
        </Section>

        <Section id="frontend" label="07. Frontend architecture" title="A dashboard that follows the data">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                React Router 7 defines the routes: public marketing pages, authentication
                pages, a public status route, and a protected dashboard area. One
                <code className="mx-1 rounded bg-surface px-1 font-mono text-foreground">ProtectedRoute</code>
                guards signed-in routes, and a workspace gate redirects a new account to
                onboarding before any dashboard page renders.
              </p>
              <p>
                The application context creates the Supabase client with a token getter that
                calls Clerk for each request. If Clerk returns no token, the request fails
                loudly instead of becoming an anonymous call with a confusing permission
                error.
              </p>
              <p>
                A shared live-data context loads monitors and health once for the whole app.
                Pages subscribe to it and refresh on a timer, so the global down banner, the
                list and the dashboard cannot show different numbers.
              </p>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Tailwind CSS v4 tokens drive the theme, and Recharts renders the latency and
                uptime charts. The monitor form checks the URL, interval, timeout, headers and
                assertions before it submits, and Zod schemas describe the monitor shape for
                the validation tests. Database constraints repeat the important limits.
              </p>
              <p>
                The public marketing pages are prerendered at build time with a separate SSR
                entry, then hydrated in the browser. The dashboard is client-rendered because
                it depends on a live session and live data.
              </p>
              <p>
                The monitor form exposes advanced options without hiding the basics: method,
                expected status, interval and timeout are always visible, while headers,
                body, authentication and assertions sit in an optional request section.
              </p>
            </div>
          </div>
        </Section>

        <Section id="backend" label="08. Backend architecture" title="Server logic inside PostgreSQL">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Pingoryx has no custom application server. Business logic lives in numbered
                SQL migrations: functions create workspaces and invitations, claim due
                monitors, record check results, manage the incident lifecycle, aggregate
                analytics, read public status pages and lease alerts.
              </p>
              <p>
                Each function is SECURITY DEFINER with a pinned search path. Worker-only
                functions are granted to the service role and revoked from public, anon and
                authenticated roles. Functions used by the app resolve the caller from the
                JWT and re-check workspace membership before they touch a row.
              </p>
              <p>
                The only server code outside the database is the Deno Edge Function. It owns
                HTTP requests, redirect handling, response assertions and outbound delivery,
                and it calls the same SQL functions the rest of the system relies on.
              </p>
            </div>
            <div className="space-y-5">
              <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <Database className="h-4 w-4 text-accent2" />
                  SQL functions
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Workspace creation, invitations, monitor claiming, result recording,
                  incident transitions, analytics, status pages, alert claiming and pruning.
                  Triggers keep timestamps and guard the last owner.
                </p>
              </div>
              <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <Server className="h-4 w-4 text-accent" />
                  Deno worker
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Routes: check-monitors, drain-alerts, prune, email-status, test-email and
                  health. Requests need the cron secret or the service role key.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="database" label="09. Database design" title="A schema built around workspaces">
          <div className="overflow-x-auto rounded-2xl border border-edge/70 bg-card/70 backdrop-blur-md">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-edge/60 bg-surface/50 font-mono text-[11px] uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Table</th>
                  <th className="px-5 py-3 font-medium">Purpose</th>
              </tr>
              </thead>
              <tbody className="divide-y divide-edge/50 text-muted">
                {[
                  ['organizations', 'Workspace row; personal or organization kind, slug, logo'],
                  ['user_profiles', 'Clerk user ID, name, email and avatar used in member lists'],
                  ['workspace_memberships', 'User-to-workspace role and status, with a last-owner guard'],
                  ['workspace_invitations', 'Single-use invite token, email, role and expiry'],
                  ['api_monitors', 'Endpoint, method, schedule, counters and current status'],
                  ['monitor_secrets', 'Headers, body and auth config, readable only by the worker'],
                  ['monitor_check_history', 'One row per check: status, code, latency, error, success'],
                  ['incidents', 'One open incident per outage, with resolution time and metadata'],
                  ['alert_queue', 'Pending down and recovery events with a claim lease'],
                  ['alert_history', 'Delivery attempts with channel, masked destination and result'],
                  ['notification_preferences', 'Per-user email and webhook choices'],
                  ['status_pages', 'Public page name, slug, description and visibility'],
                  ['status_page_monitors', 'Which monitors appear on which status page'],
                  ['internal_settings', 'Worker-only cron secret; service role access only'],
                  ['audit_logs', 'Security audit trail'],
                ].map(([table, purpose]) => (
                  <tr key={table}>
                    <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-foreground">{table}</td>
                    <td className="px-5 py-3">{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="font-display text-base font-semibold text-foreground">Integrity rules</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>Foreign keys with cascade deletes for workspace-owned rows.</li>
                <li>A unique index allows one down and one recovery alert per incident.</li>
                <li>Check intervals, status codes, roles and statuses are constrained.</li>
                <li>Error messages are capped at 500 characters before storage.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="font-display text-base font-semibold text-foreground">History retention</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The worker exposes a prune route that deletes check rows older than 30 days.
                Clearing one monitor's history is a separate, authorized function: it locks
                the monitor row, deletes only check rows and sets last_check to null, keeping
                incidents and the alert log intact.
              </p>
            </div>
          </div>
        </Section>

        <Section id="auth" label="10. Authentication and authorization" title="Clerk identity, database authority">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Clerk owns sign-in and sign-up. Its session JWT is passed to Supabase as a
                third-party auth token, so PostgREST evaluates every request as the signed-in
                user. The Supabase anonymous key is safe in the client because RLS decides
                what that key can read.
              </p>
              <p>
                On first load the app calls sync_user_profile, which copies the name, email
                and avatar from the verified session into user_profiles. The function reads
                the user ID from the JWT; it never accepts one from the client.
              </p>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <KeyRound className="h-4 w-4 text-accent" />
                Four workspace roles
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li>
                  <span className="font-mono text-xs text-accent">owner</span> — full control,
                  including workspace settings and deletion.
                </li>
                <li>
                  <span className="font-mono text-xs text-accent">admin</span> — manages
                  members, invitations, status pages and settings.
                </li>
                <li>
                  <span className="font-mono text-xs text-accent">member</span> — creates and
                  edits monitors and acknowledges incidents.
                </li>
                <li>
                  <span className="font-mono text-xs text-accent">viewer</span> — read-only
                  access to the workspace.
                </li>
              </ul>
            </div>
          </div>
        </Section>

        <Section id="tenancy" label="11. Workspace and multi-tenant security" title="Isolation is a database rule">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Every monitor, check, incident, alert and status page carries an
                organization_id. Policies require an active membership in that workspace, and
                write policies require a writer role. A helper function reads the caller from
                the JWT, so a forged request body cannot change the tenant.
              </p>
              <p>
                The service role bypasses RLS, so worker code treats every row as untrusted.
                When an alert is loaded, the monitor, incident and workspace IDs are
                cross-checked before an email or webhook is built. A corrupted queue row is
                recorded as skipped, never delivered across tenants.
              </p>
            </div>
            <ul className="space-y-3">
              {[
                'RLS is enabled on every user-facing table.',
                'Public status data comes from one narrow function, not from table access.',
                'Monitor secrets have no select policy for clients.',
                'Internal settings are readable only by the service role.',
                'Anonymous roles are revoked from application tables.',
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-edge/70 bg-card/70 p-4 text-sm leading-relaxed text-muted"
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="engine" label="12. Monitoring engine and worker" title="One check, start to finish">
          <ol className="grid gap-4 sm:grid-cols-2">
            {[
              ['Lease', 'claim_due_monitors selects due, active monitors with FOR UPDATE SKIP LOCKED and moves next_check forward by 90 seconds.'],
              ['Validate', 'The SSRF guard checks the scheme, host, resolved IP, port and path, and rejects credentials embedded in the URL.'],
              ['Request', 'The worker sends the configured method, headers and body with a hard timeout and redirects handled manually.'],
              ['Assert', 'A status mismatch fails the check. JSON assertions compare dot-notation paths with expected values.'],
              ['Record', 'update_monitor_check_result writes one history row and updates last_check, next_check and the two counters.'],
              ['Decide', 'manage_incident_lifecycle opens or resolves an incident and queues exactly one alert per transition.'],
            ].map(([title, body], index) => (
              <li key={title} className="rounded-2xl border border-edge/70 bg-card/70 p-5 backdrop-blur-md">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Step {index + 1} · {title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-5">
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
                <Timer className="h-4 w-4 text-accent" /> Schedule
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every 30 seconds, 25 monitors per run and 5 checks in parallel. Longer fleets
                need a faster schedule or a smaller limit.
              </p>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-5">
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
                <Radio className="h-4 w-4 text-accent2" /> Measurement
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Latency covers the request and any redirect hops. Responses are read with a
                128 KB cap; some above 3 seconds are flagged as slow.
              </p>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-5">
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
                <LockKeyhole className="h-4 w-4 text-accent" /> Credentials
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Stored secrets are loaded only by the worker. On a cross-origin redirect the
                body is dropped and credentials are not forwarded.
              </p>
            </div>
          </div>
        </Section>

        <Section id="incidents" label="13. Incident detection and recovery" title="Two failures to open, two successes to close">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                A single failed check is noise; two in a row is treated as an outage. The
                counter lives on the monitor row and is updated in the same transaction as
                the check result. When it reaches two, the lifecycle function opens one
                incident, records the sanitized error and status code, and queues a down
                alert.
              </p>
              <p>
                Recovery needs two consecutive successes. The incident is then marked
                resolved with a resolved_at timestamp and a duration, and a recovery alert is
                queued. An open incident is locked during the transition so a duplicate
                lifecycle call cannot create a second one.
              </p>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="font-display text-base font-semibold text-foreground">Why the UI cannot resolve</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                A person can acknowledge an incident, but only the worker may resolve it.
                Health badges use the worker counters instead of incident status, so a closed
                incident cannot make a still-failing monitor look healthy. This rule is
                enforced in the API layer as well as the UI.
              </p>
            </div>
          </div>
        </Section>

        <Section id="alerts" label="14. Alert and notification system" title="Delivered once, by the worker">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Alerts are rows in a queue, not direct sends. The worker claims up to 20
                pending rows with a five-minute lease, loads active workspace members and
                their preferences, and builds one message per recipient. A unique index on
                incident and event stops a duplicate alert, and each email carries a
                per-recipient idempotency key.
              </p>
              <p>
                Webhooks are posted as JSON after the destination passes the same SSRF guard
                used for monitoring. Email goes through the Resend HTTP API when
                RESEND_API_KEY and ALERT_FROM_EMAIL are set. Without them, the attempt is
                skipped and the alert stays pending instead of pretending to send.
              </p>
            </div>
            <div className="space-y-5">
              <div className="rounded-2xl border border-edge/70 bg-card/70 p-6">
                <h3 className="font-display text-base font-semibold text-foreground">Email template</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  The email is rendered by a pure module with HTML escaping, link
                  normalization and redaction of tokens, cookies, credentials and IP
                  addresses. The monitored URL is displayed as text, never as a link.
                </p>
              </div>
              <div className="rounded-2xl border border-edge/70 bg-card/70 p-6">
                <h3 className="font-display text-base font-semibold text-foreground">Delivery log</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Every attempt is recorded as sent, failed or skipped with a masked
                  destination. The notifications page shows the latest entries so a skipped
                  alert is visible, not silent.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="history" label="15. Monitor check history" title="The record behind every number">
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              Each check stores a timestamp, status (up, down, error or timeout), HTTP status
              code, response time, a success flag, a latency warning and a sanitized error
              message. The monitor detail page loads the newest checks, draws latency and
              uptime charts, and lists failed checks with their reason.
            </p>
            <p>
              Uptime is calculated from those rows, never stored as a headline figure. The
              analytics function accepts a range of up to 366 days, chooses hourly buckets
              for short windows and daily buckets for longer ones, and returns null uptime for
              a monitor with no checks in the window.
            </p>
            <p>
              Check history is separate from incident history. Clearing one monitor's checks
              requires a writer role, locks the monitor row, deletes only check rows and sets
              the last check to null. Incidents, alerts and the monitor configuration remain.
            </p>
          </div>
        </Section>

        <Section id="status-pages" label="16. Public status pages" title="Uptime you can share">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                A workspace can create status pages, choose a slug and attach monitors. Public
                pages are read-only and unauthenticated, and come from a single function that
                returns only the page, each service's host, current status, 24-hour uptime and
                incidents from the last 30 days.
              </p>
              <p>
                Private pages are not readable without a session. Public pages refresh every
                60 seconds, and the route sets a noindex directive so a customer's service
                names do not appear in search results.
              </p>
            </div>
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <h3 className="font-display text-base font-semibold text-foreground">What a public page shows</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                <li>Service name and host, with the current up, down or paused state</li>
                <li>Uptime for the last 24 hours, or “No data” when no check exists</li>
                <li>Incident titles with detected and resolved times from the last 30 days</li>
                <li>A refresh every 60 seconds and the time of the last update</li>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Monitor paths, headers, request bodies and credentials are never part of the response.
              </p>
            </div>
          </div>
        </Section>

        <Section id="team" label="17. Team invitations" title="Roles, invites and a safe last owner">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Owners and admins invite a person by email and choose a role. The database
                creates a single-use token with an expiry, removes any older pending invite
                for the same address, and rejects an address that is already a member.
              </p>
              <p>
                The invite page previews the workspace and role before the visitor joins. The
                accept function checks that the invitation is pending, not expired, and that
                the signed-in user's synced email matches the invited address. On success it
                creates or reactivates the membership.
              </p>
            </div>
            <div className="space-y-5">
              <div className="rounded-2xl border border-edge/70 bg-card/70 p-6">
                <h3 className="font-display text-base font-semibold text-foreground">Guard rails</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  <li>Only owners and admins can invite or change roles.</li>
                  <li>A trigger refuses to remove the last active owner.</li>
                  <li>Viewers cannot change monitors, settings or status pages.</li>
                  <li>Leaving a workspace is allowed except for the last owner.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-edge/70 bg-card/70 p-6">
                <h3 className="font-display text-base font-semibold text-foreground">Delivery</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Invitations are shared as links, so team access does not depend on a paid
                  email provider. Sending the link automatically is not implemented.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="security" label="18. Security implementation" title="What is guarded, and what is not">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ['Tenant isolation', 'RLS policies on every table, active-membership checks and workspace-scoped functions.'],
              ['Worker privileges', 'Worker RPCs are service-role only; anon and authenticated roles are revoked.'],
              ['SSRF protection', 'Scheme, hostname, private and metadata IP ranges, ports and cloud metadata paths are blocked; DNS is resolved before the request.'],
              ['Redirect safety', 'Redirects are manual, capped at two hops, revalidated each time, and credentials are not forwarded across origins.'],
              ['Secret handling', 'Monitor headers, bodies and auth values are stored server-side and never returned to the browser.'],
              ['Output safety', 'Alert HTML escapes every value and redacts tokens, credentials and IP addresses from error text.'],
              ['Data limits', 'Request bodies are capped at 128 KB, errors at 500 characters and assertions at ten per monitor.'],
              ['Audit trail', 'Alert history records every delivery attempt, and an audit_logs table is present for security-relevant changes.'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl border border-edge/70 bg-card/70 p-5">
                <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
            Known limits: DNS-based checks cannot fully stop DNS rebinding or a
            time-of-check/time-of-use change, and Edge Functions share egress with other
            tenants. Dedicated egress and DNS pinning are the documented next steps. No
            security control is claimed as audited by a third party.
          </p>
        </Section>

        <Section id="challenges" label="19. Challenges and solutions" title="Engineering notes">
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

        <Section id="testing" label="20. Testing and quality" title="What is tested, and what is not">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                The repository has Vitest suites for validation rules, schema invariants,
                SSRF guard behaviour, worker RPC privileges, alert email rendering and
                redaction, manual check scheduling, live sync, the downtime alarm and public
                site metadata. A run of the local suite passed 184 tests across 10 files.
              </p>
              <p>
                The frontend build runs a TypeScript project build, the Vite client build, an
                SSR build and the prerender script. oxlint is configured for the client, and
                a SEO verification script checks the generated pages.
              </p>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted">
              <p>
                These tests cover pure logic and generated output. They do not prove that the
                deployed Supabase project, Clerk instance or email provider are configured
                correctly, and there is no end-to-end browser suite yet. That gap is listed
                as future work rather than counted as coverage.
              </p>
              <p>
                Manual checks covered sign-in, workspace onboarding, monitor creation and
                editing, the public status page route and the responsive dashboard.
              </p>
            </div>
          </div>
        </Section>

        <Section id="stack" label="21. Technologies used" title="Stack and tooling">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
              <dl className="space-y-4">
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
                  <Layers className="h-4 w-4 text-accent" />
                  Free-tier architecture
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  The core runs on Supabase free-tier features and Vercel's hobby deployment.
                  Email uses Resend's free tier when configured, and webhooks need no external
                  provider. Free-tier limits can change, so no "free forever" promise is made.
                </p>
              </div>
              <div className="rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <Database className="h-4 w-4 text-accent2" />
                  Data model summary
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Fifteen tables cover identities, workspaces, monitors, check history,
                  incidents, alerts, status pages and settings. Identity columns are text to
                  match Clerk, and workspace ownership is repeated on every tenant row.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="learnings" label="22. What I learned" title="Lessons from building it">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ['Leases beat "is it running" flags', 'A claim with an expiry makes overlapping cron runs safe and recovers from a crashed worker without an operator.'],
              ['Idempotency has to be designed', 'A unique key, a lease and a provider key solve different duplicate problems; one alone was not enough.'],
              ['Health needs one source of truth', 'Deriving status from worker counters stopped a resolved incident from hiding a failing monitor.'],
              ['Honest data is a feature', 'Null uptime for a monitor with no checks and a "skipped" delivery are more useful than a confident wrong number.'],
              ['RLS is an application layer', 'Writing policies first changed how I designed queries, RPCs and worker access.'],
              ['Boundaries belong in the docs', 'Stating that email needs configuration prevented a demo from implying a working inbox.'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl border border-edge/70 bg-card/70 p-5">
                <h3 className="font-display text-sm font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="future" label="23. Future improvements" title="What comes next">
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              'Verify a sending domain and test email delivery to real inboxes.',
              'Add SMS and chat integrations without making them a paid requirement.',
              'Per-monitor latency thresholds and response-body match rules.',
              'Custom domains and branding for public status pages.',
              'End-to-end Playwright tests against a seeded Supabase project.',
              'Dedicated egress, DNS pinning and IPv6 hardening for the worker.',
              'Worker fan-out beyond 25 monitors per run with queue-based scaling.',
              'Billing and team plans, kept separate from the core monitoring path.',
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-2xl border border-edge/70 bg-card/70 p-5 text-sm leading-relaxed text-muted"
              >
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="links" label="Links" title="Try it or read the code">
          <div className="grid gap-5 sm:grid-cols-2">
            <a
              href="https://pingoryx.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Live demo</p>
                <p className="mt-2 font-display text-lg font-semibold text-foreground group-hover:text-accent">
                  pingoryx.vercel.app
                </p>
                <p className="mt-2 text-sm text-muted">Open the app and create a workspace.</p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-accent" />
            </a>

            <a
              href="https://github.com/hamzalodhi2023/Pingoryx"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-edge/70 bg-card/70 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Repository</p>
                <p className="mt-2 font-display text-lg font-semibold text-foreground group-hover:text-accent">
                  github.com/hamzalodhi2023/Pingoryx
                </p>
                <p className="mt-2 text-sm text-muted">
                  React client, SQL migrations and the Deno monitoring worker.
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
              href="/projects/kharchflow"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:underline"
            >
              Read the KharchFlow case study
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:underline"
            >
              Contact me
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}

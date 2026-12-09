# Hamza Khan Lodhi — Full Stack Developer Portfolio

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=0b1a24)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://hamza-khan-lodhi.vercel.app/)

Personal portfolio of **Hamza Khan Lodhi**, a Full Stack Developer based in Karachi, Pakistan.

**Live site:** [hamza-khan-lodhi.vercel.app](https://hamza-khan-lodhi.vercel.app/)

## Preview

![Hamza Khan Lodhi — Full Stack Developer portfolio preview](public/og-image.png)

_The social preview card above is the only committed image of the site; no UI screenshots are stored in this repository._

## About

I build modern, responsive full stack web applications with React, Next.js, Node.js and TypeScript. I have hands-on experience across frontend interfaces, backend APIs and databases, and I am currently a Full Stack Developer Intern at [Geeks of Kolachi](https://geeksofkolachi.com/) in Karachi, Pakistan.

## Features

- Single-page responsive portfolio that works on mobile, tablet and desktop
- Dark and light themes with the theme applied before first paint (no flash)
- Interactive 3D wave-grid backdrop (Three.js via React Three Fiber), lazy-loaded and dialled back on mobile and for reduced-motion users
- Animated hero with typewriter roles, portrait and quick contact links
- About, skills, experience, projects, credentials and contact sections with scroll-reveal animations
- Downloadable CV and a Sindh Police Certificate of Appreciation opened in a new tab
- WhatsApp, email, phone and social contact actions, including copy-to-clipboard email
- SEO metadata: canonical URL, Open Graph, Twitter cards, Person / WebSite / ProfilePage JSON-LD, `robots.txt` and `sitemap.xml`
- Accessible navigation: skip link, labelled icons, focus-visible styles and semantic section headings
- Preloader and custom cursor that respect `prefers-reduced-motion`
- Dedicated KharchFlow and Pingoryx case-study pages, each with its own title, description, canonical URL, Open Graph image, JSON-LD and sitemap entry

## Featured Project — Pingoryx

[![Pingoryx — uptime and API monitoring](public/images/projects/pingoryx-og.png)](https://pingoryx.vercel.app)

**Pingoryx** is a multi-tenant uptime and API monitoring SaaS. A scheduled Supabase Edge Function checks HTTP endpoints, records the real status code, latency and outcome, opens one incident after two failed checks, resolves it after two successes, and queues email or webhook alerts. The dashboard covers monitors, incidents, analytics and check history, and each workspace can publish a read-only status page.

The app is built with React 19, TypeScript, Vite, Tailwind CSS v4 and Clerk on the client, Supabase PostgreSQL with Row Level Security for data, and Deno Edge Functions scheduled by pg_cron for monitoring.

- **Live app:** [pingoryx.vercel.app](https://pingoryx.vercel.app)
- **Repository:** [hamzalodhi2023/Pingoryx](https://github.com/hamzalodhi2023/Pingoryx)
- **Case study:** [hamza-khan-lodhi.vercel.app/projects/pingoryx](https://hamza-khan-lodhi.vercel.app/projects/pingoryx)

## Featured Project — KharchFlow

[![KharchFlow — offline-first personal finance app](public/images/projects/kharchflow-og.png)](https://kharchflow.vercel.app/)

**KharchFlow** is a free, offline-first personal finance and expense tracking application. It covers income and expenses, multiple accounts, budgets, categories, recurring transactions, savings goals, bill tracking, analytics, reports and CSV export, with a responsive interface, multiple themes and 15 languages with RTL support.

The app is built with React 19, TypeScript, Vite, Tailwind CSS v4 and Supabase (Postgres, Auth and Row Level Security), and ships as an installable PWA. Offline writes are kept in a per-user IndexedDB store and replayed through a persistent outbox when the connection returns.

- **Live app:** [kharchflow.vercel.app](https://kharchflow.vercel.app/)
- **Repository:** [hamzalodhi2023/KharchFlow](https://github.com/hamzalodhi2023/KharchFlow)
- **Case study:** [hamza-khan-lodhi.vercel.app/projects/kharchflow](https://hamza-khan-lodhi.vercel.app/projects/kharchflow/)

## Tech Stack

| Area | Used in this project |
| --- | --- |
| Framework | React 18, React DOM 18 |
| Language | TypeScript 5 (strict) |
| Build tool | Vite 5 with `@vitejs/plugin-react` |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| 3D | Three.js, `@react-three/fiber` |
| Icons | `lucide-react` |
| Hosting | Vercel (live site); Netlify config included |

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install

```bash
git clone https://github.com/hamzalodhi2023/Hamza-Khan-Lodhi.git
cd Hamza-Khan-Lodhi
npm install
```

### Local development

```bash
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

### Type check

```bash
npx tsc --noEmit
```

### Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`, which is what the live Vercel deployment serves.

## Project Structure

```text
.
├── public/
│   ├── certificates/                 # Sindh Police certificate (PDF)
│   ├── icons/                        # Favicons, Apple touch icon, maskable icon
│   ├── images/                       # Portrait images
│   ├── images/projects/              # Project screenshots, logos and social cards
│   ├── cv.pdf                        # Downloadable CV
│   ├── og-image.png                  # Social preview image (1200×630)
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── src/
│   ├── components/                   # Page sections and UI (Hero, About, Skills, …)
│   ├── data/cv.ts                    # Single source of truth for portfolio content
│   ├── lib/                          # Theme, media-query and scroll-reveal hooks
│   ├── pages/kharchflow/             # KharchFlow case-study page and entry point
│   ├── pages/pingoryx/               # Pingoryx case-study page and entry point
│   ├── App.tsx                       # Page composition, preloader, 3D scene
│   ├── index.css                     # Tailwind layers, theme tokens, animations
│   └── main.tsx                      # React entry point
├── index.html                        # Meta tags, JSON-LD, theme bootstrap, noscript fallback
├── projects/
│   ├── kharchflow/index.html         # Static case-study entry with its own SEO tags
│   └── pingoryx/index.html           # Static case-study entry with its own SEO tags
├── netlify.toml                      # Redirects, caching and security headers
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## Deployment

The live portfolio is deployed on Vercel at [hamza-khan-lodhi.vercel.app](https://hamza-khan-lodhi.vercel.app/), built from this repository with `npm run build` and served from `dist/`.

The repository also ships `netlify.toml` for Netlify-compatible hosting. It defines:

- the `npm run build` command and `dist` publish directory
- the canonical HTTPS redirect and SPA fallback
- long-lived caching for hashed assets, plus cache rules for images, PDFs and HTML
- security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS)

## Contact

- **Portfolio:** [hamza-khan-lodhi.vercel.app](https://hamza-khan-lodhi.vercel.app/)
- **Email:** [hamzalodhi2023@gmail.com](mailto:hamzalodhi2023@gmail.com)
- **LinkedIn:** [linkedin.com/in/hamzakhanlodhi](https://www.linkedin.com/in/hamzakhanlodhi/)
- **GitHub:** [github.com/hamzalodhi2023](https://github.com/hamzalodhi2023)
- **Location:** Karachi, Sindh, Pakistan

## Author

**Hamza Khan Lodhi** — Full Stack Developer
[GitHub profile](https://github.com/hamzalodhi2023)

---

© Hamza Khan Lodhi. All rights reserved.

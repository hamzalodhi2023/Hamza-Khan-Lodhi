import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import CustomCursor from './CustomCursor';
import { useTheme } from '../lib/useTheme';

/** Shared layout for every dedicated page: background, nav, footer, cursor. */
export default function PageShell({ path, children }: { path: string; children: ReactNode }) {
  const { theme, toggle } = useTheme();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        Skip to content
      </a>

      <div className="pointer-events-none fixed inset-0 -z-20 grid-bg opacity-[0.35]" aria-hidden="true" />
      <div
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent"
        aria-hidden="true"
      />

      <CustomCursor />
      <Navbar theme={theme} toggleTheme={toggle} path={path} />

      <main id="main-content">{children}</main>

      <Footer />
    </div>
  );
}

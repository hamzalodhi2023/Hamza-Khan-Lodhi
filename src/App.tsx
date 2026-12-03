import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import {
  AboutPreview,
  ContactPreview,
  CredentialsPreview,
  ExperiencePreview,
  ProjectsPreview,
  SkillsPreview,
} from './components/home/Previews';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import { useTheme } from './lib/useTheme';
import { useIsMobile, usePrefersReducedMotion } from './lib/useMedia';

// The 3D scene is the heaviest chunk — lazy-load so first paint stays fast.
const Scene3D = lazy(() => import('./components/Scene3D'));

// The intro overlay belongs to the first visit only: returning to the
// homepage through client-side navigation should feel instant, not replayed.
let introPlayed = false;

function Loader() {
  return (
    <div className="absolute inset-0 -z-10 grid-bg opacity-30" aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
    </div>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [showScene, setShowScene] = useState(false);
  const [loading, setLoading] = useState(() => !introPlayed);

  // Lock scroll while the preloader is visible.
  useEffect(() => {
    if (!loading) return;
    document.body.classList.add('is-loading');
    return () => document.body.classList.remove('is-loading');
  }, [loading]);

  const handleLoaded = useCallback(() => {
    introPlayed = true;
    setLoading(false);
    document.body.classList.remove('is-loading');
  }, []);

  // Load the 3D scene only once the intro is over and the browser is idle.
  // three.js is ~220 KiB of JavaScript: it must not compete with the LCP image,
  // the fonts or the first render for bandwidth and main-thread time.
  useEffect(() => {
    if (loading) return;

    let timer = 0;
    let idleHandle = 0;

    const start = () => {
      timer = window.setTimeout(() => setShowScene(true), 0);
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(start, { timeout: 2000 });
    } else {
      timer = window.setTimeout(start, 300);
    }

    return () => {
      window.clearTimeout(timer);
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleHandle);
    };
  }, [loading]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Skip link for keyboard users / screen readers */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        Skip to content
      </a>

      {/* Global background layers */}
      <div
        className="pointer-events-none fixed inset-0 -z-20 grid-bg opacity-[0.35]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* 3D backdrop (desktop-heavy, dialled back on mobile) */}
      {showScene ? (
        <Suspense fallback={<Loader />}>
          <div className="pointer-events-none fixed inset-0 -z-10 opacity-90">
            <Scene3D isDark={theme === 'dark'} reducedMotion={reducedMotion} isMobile={isMobile} />
          </div>
        </Suspense>
      ) : (
        <Loader />
      )}

      {/* The intro overlay is client-only so prerendered HTML is never covered. */}
      {loading && typeof window !== 'undefined' && <Preloader onDone={handleLoaded} />}
      <CustomCursor />

      <Navbar theme={theme} toggleTheme={toggle} path="/" />

      <main id="main-content">
        <Hero />
        <AboutPreview />
        <SkillsPreview />
        <ExperiencePreview />
        <ProjectsPreview />
        <CredentialsPreview />
        <ContactPreview />
      </main>

      <Footer />
    </div>
  );
}

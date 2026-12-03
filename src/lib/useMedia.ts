import { useEffect, useState } from 'react';

const prefersReducedMotion = '(prefers-reduced-motion: reduce)';

/** True when the user prefers reduced motion. */
export function usePrefersReducedMotion() {
  // Read the real value on the first render so heavy effects never start
  // (the app is client-rendered, so window is always available here).
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.(prefersReducedMotion).matches
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(prefersReducedMotion);
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/** True on touch / small screens where heavy 3D should be dialled back. */
export function useIsMobile(breakpoint = 768) {
  const query = `(max-width: ${breakpoint}px)`;
  // Match the viewport immediately: otherwise mobile mounts the desktop 3D
  // scene, then remounts it after the effect runs.
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.(query).matches
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia(query);
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return isMobile;
}

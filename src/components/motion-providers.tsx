'use client';

import React from 'react';
import { motion, MotionConfig, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';

// Global motion provider.
// - Respects prefers-reduced-motion via MotionConfig.
// - Mounts Lenis for smooth scroll once on the client, disables it if reduced motion is on.
// - Exposes window.__lenis so jumpTo (in landing-app) can use Lenis.scrollTo if present.
export function MotionProviders({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  React.useEffect(() => {
    if (reduce) return;
    // Don't double-mount in dev StrictMode.
    type LenisWindow = Window & { __lenis?: Lenis };
    if ((window as LenisWindow).__lenis) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Don't hijack touch — let mobile use native momentum.
      syncTouch: false,
    });

    (window as LenisWindow).__lenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as LenisWindow).__lenis;
    };
  }, [reduce]);

  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}

// Re-export motion for convenience so other files only import from one place if they want.
export { motion };

// Shared motion variants, easings, and helpers.
// Single source of truth for the site's animation language.

import type { Variants, Transition } from 'motion/react';

// Editorial easing — natural deceleration, no springy overshoot for entries.
export const ease = {
  // Smooth entry curve (similar to easeOutExpo but gentler).
  out: [0.22, 1, 0.36, 1] as [number, number, number, number],
  // Symmetric in/out for state changes.
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
};

// Default spring for layout transitions and pointer-driven motion.
export const spring = {
  smooth: { type: 'spring', stiffness: 260, damping: 32, mass: 0.9 } as Transition,
  snappy: { type: 'spring', stiffness: 400, damping: 28, mass: 0.8 } as Transition,
  // For the reading progress bar — generous, expensive feel.
  progress: { type: 'spring', stiffness: 180, damping: 28, restDelta: 0.001 } as Transition,
};

// Universal entry variant. Used for headings, body copy, cards.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: ease.out },
  },
};

// Slightly tighter version for body copy and supporting elements.
export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: ease.out },
  },
};

// Container variant that staggers its children.
export const staggerContainer = (delayChildren = 0, stagger = 0.07): Variants => ({
  hidden: {},
  visible: {
    transition: {
      delayChildren,
      staggerChildren: stagger,
    },
  },
});

// Hero headline: slightly heavier reveal, with optional blur.
export const heroLine: Variants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: ease.out },
  },
};

// Direction-aware reveal (used in Fit for left/right rhythm).
export const fadeFrom = (direction: 'left' | 'right' = 'left'): Variants => ({
  hidden: { opacity: 0, x: direction === 'left' ? -16 : 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: ease.out },
  },
});

// IntersectionObserver default — fire once, slightly inside the viewport.
export const viewportOnce = { once: true, amount: 0.25 } as const;
export const viewportOnceTight = { once: true, amount: 0.4 } as const;

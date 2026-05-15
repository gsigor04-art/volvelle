'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { fadeUp, viewportOnce } from '@/lib/motion';

// Scroll-triggered reveal. Defaults to fadeUp.
// Use `as` to render a different element. Use `variants` to override.
type RevealProps = {
  children: React.ReactNode;
  variants?: Variants;
  delay?: number;
  amount?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: 'div' | 'section' | 'article' | 'header' | 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'li' | 'ul';
};

export function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  amount,
  className,
  style,
  as = 'div',
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as as keyof React.JSX.IntrinsicElements;
    return React.createElement(Tag, { className, style }, children);
  }

  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...viewportOnce, ...(amount ? { amount } : {}) }}
      variants={variants}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
}

// Convenience: a staggered container that reveals on scroll.
// Children are revealed in sequence based on stagger.
export function RevealGroup({
  children,
  stagger = 0.08,
  delayChildren = 0,
  amount,
  className,
  style,
  as = 'div',
}: {
  children: React.ReactNode;
  stagger?: number;
  delayChildren?: number;
  amount?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: 'div' | 'section' | 'ul' | 'ol';
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { delayChildren, staggerChildren: stagger },
    },
  };

  if (reduce) {
    const Tag = as as keyof React.JSX.IntrinsicElements;
    return React.createElement(Tag, { className, style }, children);
  }

  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...viewportOnce, ...(amount ? { amount } : {}) }}
      variants={container}
    >
      {children}
    </MotionTag>
  );
}

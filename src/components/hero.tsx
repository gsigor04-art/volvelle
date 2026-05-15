'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SectionLabel, CTA, Stat } from './primitives';
import { defaultTheme } from '@/lib/theme';
import { SectionFrame } from './section-frame';
import { CurrentlyReading } from './currently-reading';
import { ease, heroLine, fadeUpSm } from '@/lib/motion';

export function Hero({ colors, fonts, ctaPressed, onCTA, activeSection = 'hero' }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts; ctaPressed: boolean; onCTA: () => void; activeSection?: string }) {
  const reduce = useReducedMotion();

  // Page-load orchestration: nav 100ms, headline 200ms, body 400ms, CTA 550ms, progress 600ms (in landing-app).
  const container = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.12,
      },
    },
  };

  const leftMargin = (
    <div>
      <div style={{
        fontFamily: '"Lato", system-ui, sans-serif',
        color: colors.accent,
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        fontSize: 11,
        fontWeight: 600,
        marginBottom: 16,
      }}>§ 01</div>
      <div style={{
        fontFamily: '"Lato", system-ui, sans-serif',
        textTransform: 'uppercase',
        fontSize: 11,
        opacity: 0.5,
        letterSpacing: '0.08em',
        lineHeight: 1.5,
      }}>
        Independent<br />
        AI Engineer
      </div>
      <div style={{ marginTop: 32, borderTop: `1px solid ${colors.border}`, paddingTop: 16 }}>
        <CurrentlyReading activeSection={activeSection} colors={colors} fonts={fonts} />
      </div>
    </div>
  );

  const rightMargin = (
    <div>
      <div style={{
        fontFamily: '"Lato", system-ui, sans-serif',
        color: '#888',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        fontSize: 11,
        fontWeight: 600,
        marginBottom: 16,
      }}>At a glance</div>

      {[
        { n: '14', l: 'Day delivery' },
        { n: '01', l: 'Problem at a time' },
        { n: '∞', l: 'Iteration' },
      ].map((stat, i) => (
        <motion.div
          key={stat.n}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: ease.out, delay: 0.8 + i * 0.08 }}
          style={{
            borderTop: `1px solid ${colors.border}`,
            paddingTop: 12,
            marginTop: i === 0 ? 0 : 16,
          }}
        >
          <div style={{
            fontFamily: fonts.headline,
            fontSize: 24,
            lineHeight: 1,
            color: '#111',
          }}>{stat.n}</div>
          <div style={{
            fontFamily: '"Lato", system-ui, sans-serif',
            fontSize: 10,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: '#888',
            marginTop: 4,
          }}>{stat.l}</div>
        </motion.div>
      ))}
    </div>
  );

  // Headline is split into three lines so each fades in independently.
  const headlineLines = [
    <>I Build Custom</>,
    <>AI Agents for</>,
    <>Companies<span style={{ color: colors.accent }}>.</span></>,
  ];

  return (
    <SectionFrame
      id="hero"
      className="px-6 pt-16 pb-14 md:px-8 relative grain"
      leftMarginContent={leftMargin}
      rightMarginContent={rightMargin}
    >
      {/* Ambient backdrop — slow gradient drift, decorative only */}
      <div className="hero-ambient" aria-hidden />

      <motion.div
        className="mx-auto w-full max-w-[680px] relative"
        initial={reduce ? 'visible' : 'hidden'}
        animate="visible"
        variants={container}
      >
        <motion.div className="lg:hidden" variants={fadeUpSm}>
          <SectionLabel muted={colors.muted}>Independent AI Engineer</SectionLabel>
        </motion.div>

        <h1
          className="mt-5 text-[40px] leading-[1.08] md:text-[56px] lg:text-[56px] lg:leading-[1.05] lg:tracking-[-0.01em]"
          style={{
            fontFamily: fonts.headline,
            fontWeight: 500,
            color: colors.fg,
            letterSpacing: '-0.01em',
          }}
        >
          {headlineLines.map((line, i) => (
            <motion.span
              key={i}
              variants={heroLine}
              style={{ display: 'block' }}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          variants={fadeUpSm}
          className="mt-6 mb-8 text-base md:text-lg lg:text-[17px] lg:leading-[1.6] leading-[1.7] max-w-[320px] md:max-w-[420px]"
          style={{
            fontFamily: '"Lato", system-ui, sans-serif',
            color: colors.muted,
          }}
        >
          For teams that want real automation — not demos, not experiments.
        </motion.p>

        <motion.div variants={fadeUpSm}>
          <CTA accent={colors.accent} pressed={ctaPressed} onClick={onCTA} full={false} magnetic shimmer>
            Book Free Audit
          </CTA>
        </motion.div>

        <motion.div
          variants={fadeUpSm}
          className="flex lg:hidden"
          style={{ gap: 18, marginTop: 36, alignItems: 'center' }}
        >
          <Stat n="14" label="Day delivery" colors={colors} fonts={fonts} />
          <div style={{ width: 1, height: 28, background: colors.border }} />
          <Stat n="01" label="Problem at a time" colors={colors} fonts={fonts} />
          <div style={{ width: 1, height: 28, background: colors.border }} />
          <Stat n="∞" label="Iteration" colors={colors} fonts={fonts} />
        </motion.div>
      </motion.div>
    </SectionFrame>
  );
}

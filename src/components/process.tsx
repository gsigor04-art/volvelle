'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SectionLabel, Rule } from './primitives';
import { defaultTheme } from '@/lib/theme';
import { SectionFrame } from './section-frame';
import { Reveal } from './reveal';
import { ease, fadeUp, fadeUpSm } from '@/lib/motion';

export function Process({ colors, fonts }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
  const reduce = useReducedMotion();
  const steps = [
    { n: '01', t: 'Audit', d: 'Map your workflow and identify the highest-leverage automation points.' },
    { n: '02', t: 'Build', d: 'Custom AI skills fitted to your operations.' },
    { n: '03', t: 'Deploy', d: 'Integrated, tested, used in real conditions.' },
    { n: '04', t: 'Optimize', d: 'Iterate on results. The system improves as your team uses it.' },
  ];

  const leftMargin = (
    <div className="lg:sticky lg:top-[88px]">
      <div style={{
        fontFamily: '"Lato", system-ui, sans-serif',
        color: colors.accent,
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        fontSize: 11,
        fontWeight: 600,
        marginBottom: 16,
      }}>§ 04</div>
      <SectionLabel muted={colors.muted}>How I work</SectionLabel>
      <div style={{
        marginTop: 16,
        fontFamily: '"Lato", system-ui, sans-serif',
        fontSize: 11,
        color: '#999',
        letterSpacing: '0.04em',
        lineHeight: 1.5,
      }}>
        Four steps. Two weeks. One problem at a time.
      </div>
    </div>
  );

  const rightMargin = (
    <div className="lg:sticky lg:top-[88px]">
      <div style={{
        fontFamily: '"Lato", system-ui, sans-serif',
        color: '#888',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        fontSize: 11,
        fontWeight: 600,
        marginBottom: 16,
      }}>Four steps</div>

      {steps.map(step => (
        <div key={step.n} style={{
          borderTop: `1px solid ${colors.border}`,
          padding: '8px 0',
        }}>
          <span style={{
            fontFamily: '"Lato", system-ui, sans-serif',
            fontSize: 11,
            color: '#888',
            marginRight: 8,
          }}>{step.n}</span>
          <span style={{
            fontFamily: '"Lato", system-ui, sans-serif',
            fontSize: 12,
            fontWeight: 600,
            color: '#111',
          }}>{step.t}</span>
        </div>
      ))}
    </div>
  );

  return (
    <SectionFrame
      id="process"
      className="px-6 pb-14 md:px-8"
      leftMarginContent={leftMargin}
      rightMarginContent={rightMargin}
    >
      <div className="mx-auto w-full max-w-[680px]">
        <Reveal as="div" className="lg:hidden" variants={fadeUpSm}>
          <SectionLabel muted={colors.muted}>How I work</SectionLabel>
        </Reveal>

        <Reveal as="h2"
          variants={fadeUp}
          className="text-[30px] md:text-[40px] lg:text-[40px] lg:leading-[1.15] mt-3 mb-5 leading-[1.15]"
          style={{
            fontFamily: fonts.headline,
            fontWeight: 500, color: colors.fg,
          }}>
          A four-step engagement.
        </Reveal>

        <Reveal as="div" variants={fadeUpSm}>
          <Rule color={colors.border} />
        </Reveal>

        <div style={{ marginTop: 8 }}>
          {steps.map((s, i) => (
            <ProcessStep
              key={s.n}
              step={s}
              colors={colors}
              fonts={fonts}
              isLast={i === steps.length - 1}
              reduce={!!reduce}
            />
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}

function ProcessStep({
  step,
  colors,
  fonts,
  isLast,
  reduce,
}: {
  step: { n: string; t: string; d: string };
  colors: typeof defaultTheme.colors;
  fonts: typeof defaultTheme.fonts;
  isLast: boolean;
  reduce: boolean;
}) {
  // Each step is its own animated row.
  // Sequence inside the row: number scales in → title → body → connector line draws down.
  const row = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.05 },
    },
  };

  const numberVariant = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: ease.out },
    },
  };

  return (
    <motion.div
      initial={reduce ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={row}
    >
      <div style={{ padding: '24px 0', display: 'flex', gap: 18 }}>
        <motion.div
          variants={numberVariant}
          style={{
            fontFamily: '"Lato", system-ui, sans-serif',
            fontWeight: 700, fontSize: 13, color: colors.accent,
            letterSpacing: '0.08em', paddingTop: 6, width: 28, flexShrink: 0,
          }}
        >
          {step.n}
        </motion.div>
        <div style={{ flex: 1 }}>
          <motion.div
            variants={fadeUp}
            className="text-[22px] md:text-[26px]"
            style={{
              fontFamily: fonts.headline, fontWeight: 500,
              color: colors.fg, marginBottom: 8, letterSpacing: '-0.005em',
            }}
          >
            {step.t}
          </motion.div>
          <motion.div
            variants={fadeUpSm}
            className="lg:text-[17px] lg:leading-[1.6]"
            style={{
              fontFamily: '"Lato", system-ui, sans-serif', fontSize: 15,
              lineHeight: 1.65, color: colors.muted,
            }}
          >
            {step.d}
          </motion.div>
        </div>
      </div>
      {!isLast && (
        <motion.div
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: ease.out, delay: 0.4 }}
          style={{
            height: 1,
            background: colors.border,
            transformOrigin: '0% 50%',
            willChange: 'transform',
          }}
        />
      )}
    </motion.div>
  );
}

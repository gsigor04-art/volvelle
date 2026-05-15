'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SectionLabel, Rule } from './primitives';
import { defaultTheme } from '@/lib/theme';
import { SectionFrame } from './section-frame';
import { Reveal, RevealGroup } from './reveal';
import { fadeUp, fadeUpSm } from '@/lib/motion';

export function UseCases({ colors, fonts }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
  const reduce = useReducedMotion();
  const cases = [
    'Internal ops assistant',
    'Sales follow-up automation',
    'Client onboarding',
    'Weekly reporting',
    'Process copilots for ops teams',
  ];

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
      }}>§ 06</div>
      <SectionLabel muted={colors.muted}>Example use cases</SectionLabel>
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
      }}>Industries</div>

      {['Operations', 'Sales', 'Customer success', 'Reporting'].map((tag) => (
        <div key={tag} style={{
          borderTop: `1px solid ${colors.border}`,
          padding: '6px 0',
          fontFamily: '"Lato", system-ui, sans-serif',
          fontSize: 12,
          color: '#444',
        }}>
          {tag}
        </div>
      ))}
    </div>
  );

  return (
    <SectionFrame
      id="use-cases"
      className="px-6 pb-14 md:px-8"
      leftMarginContent={leftMargin}
      rightMarginContent={rightMargin}
    >
      <div className="mx-auto w-full max-w-[680px]">
        <Reveal as="div" className="lg:hidden" variants={fadeUpSm}>
          <SectionLabel muted={colors.muted}>Example use cases</SectionLabel>
        </Reveal>

        <Reveal as="h2"
          variants={fadeUp}
          className="text-[30px] md:text-[40px] lg:text-[40px] lg:leading-[1.15] mt-3 mb-5 leading-[1.15]"
          style={{
            fontFamily: fonts.headline,
            fontWeight: 500, color: colors.fg,
          }}>
          Where this fits.
        </Reveal>

        <Reveal as="div" variants={fadeUpSm}>
          <Rule color={colors.border} />
        </Reveal>

        <RevealGroup
          stagger={0.07}
          delayChildren={0.05}
          style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}
        >
          {cases.map((c, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={reduce ? undefined : 'hover'}
              initial="rest"
              animate="rest"
              className="text-[17px] md:text-[19px] lg:text-[17px] lg:leading-[1.6] py-[18px] md:py-[22px]"
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                borderBottom: i < cases.length - 1 ? `1px solid ${colors.border}` : 'none',
                fontFamily: '"Lato", system-ui, sans-serif',
                color: colors.fg,
                position: 'relative',
                cursor: 'default',
              }}
            >
              <motion.span
                variants={{
                  rest: { x: 0 },
                  hover: { x: 6 },
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="text-[18px] md:text-[20px]"
                style={{ color: colors.accent, lineHeight: 1, width: 16, display: 'inline-block' }}
              >
                →
              </motion.span>
              <span style={{ flex: 1 }}>{c}</span>
              <span style={{
                fontFamily: '"Lato", system-ui, sans-serif',
                fontSize: 11, color: colors.muted, letterSpacing: '0.08em',
              }}>{String(i + 1).padStart(2, '0')}</span>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </SectionFrame>
  );
}

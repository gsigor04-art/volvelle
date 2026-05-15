'use client';

import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel, Rule } from './primitives';
import { defaultTheme } from '@/lib/theme';
import { SectionFrame } from './section-frame';
import { Reveal, RevealGroup } from './reveal';
import { fadeFrom, fadeUp, fadeUpSm } from '@/lib/motion';

export function Fit({ colors, fonts }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
  const items = [
    'You have repetitive internal work that shouldn’t require a human.',
    'You’ve tried AI tools but got generic outputs.',
    'You need automation built around your real workflow.',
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
      }}>§ 03</div>
      <SectionLabel muted={colors.muted}>Who this is for</SectionLabel>
    </div>
  );

  return (
    <SectionFrame
      id="fit"
      className="px-6 pb-14 md:px-8"
      leftMarginContent={leftMargin}
      rightMarginContent={null}
    >
      <div className="mx-auto w-full max-w-[680px]">
        <Reveal as="div" className="lg:hidden" variants={fadeUpSm}>
          <SectionLabel muted={colors.muted}>Who this is for</SectionLabel>
        </Reveal>

        <Reveal as="h2"
          variants={fadeUp}
          className="text-[30px] md:text-[40px] lg:text-[40px] lg:leading-[1.15] mt-3 mb-5 leading-[1.15]"
          style={{
            fontFamily: fonts.headline,
            fontWeight: 500, color: colors.fg,
          }}>
          If you nod three times, we should talk.
        </Reveal>

        <Reveal as="div" variants={fadeUpSm}>
          <Rule color={colors.border} />
        </Reveal>

        <RevealGroup
          stagger={0.1}
          delayChildren={0.05}
          style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 28 }}
        >
          {items.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeFrom(i % 2 === 0 ? 'left' : 'right')}
              style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}
            >
              <div style={{ flexShrink: 0, marginTop: 3 }}>
                <svg width="20" height="20" viewBox="0 0 20 20">
                  <motion.circle
                    cx="10" cy="10" r="9.5" fill="none" stroke={colors.accent} strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.1 }}
                  />
                  <motion.path
                    d="M5.5 10.5l3 3 6-6.5" stroke={colors.accent} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.45 + i * 0.1 }}
                  />
                </svg>
              </div>
              <div className="lg:text-[17px] lg:leading-[1.6]" style={{
                fontFamily: '"Lato", system-ui, sans-serif',
                fontSize: 16, lineHeight: 1.65, color: colors.fg,
              }}>{t}</div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </SectionFrame>
  );
}

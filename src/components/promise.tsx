'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SectionLabel, Rule } from './primitives';
import { defaultTheme } from '@/lib/theme';
import { SectionFrame } from './section-frame';
import { Reveal, RevealGroup } from './reveal';
import { fadeUp, fadeUpSm } from '@/lib/motion';

export function Promise({ colors, fonts, cardStyle }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts; cardStyle: 'outlined' | 'filled' | 'minimal' }) {
  const reduce = useReducedMotion();
  const items = [
    { n: '01', t: 'Workflow audit', d: 'Of your highest-friction internal process. We map every step.' },
    { n: '02', t: 'Working AI prototype', d: 'Built for that exact process. Tested with your real data.' },
    { n: '03', t: 'Deployment plan', d: 'Your team runs it without me. Documentation included.' },
  ];
  const cardBg = cardStyle === 'filled' ? colors.surface : 'transparent';
  const cardBorder = cardStyle === 'minimal' ? 'none' : `1px solid ${colors.border}`;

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
      }}>§ 02</div>
      <SectionLabel muted={colors.muted}>What you get</SectionLabel>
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
      }}>Three deliverables</div>

      {items.map((item, i) => (
        <div key={item.n} style={{
          borderTop: `1px solid ${colors.border}`,
          paddingTop: 10,
          marginTop: i === 0 ? 0 : 10,
        }}>
          <div style={{
            fontFamily: fonts.headline,
            fontSize: 14,
            color: '#888',
          }}>{item.n}</div>
          <div style={{
            fontFamily: '"Lato", system-ui, sans-serif',
            fontSize: 12,
            fontWeight: 600,
            color: '#111',
            marginTop: 4,
          }}>{item.t}</div>
        </div>
      ))}
    </div>
  );

  return (
    <SectionFrame
      id="promise"
      className="px-6 pb-14 md:px-8"
      leftMarginContent={leftMargin}
      rightMarginContent={rightMargin}
    >
      <div className="mx-auto w-full max-w-[680px]">
        <Reveal as="div" className="lg:hidden" variants={fadeUpSm}>
          <SectionLabel muted={colors.muted}>What you get</SectionLabel>
        </Reveal>

        <Reveal as="h2"
          variants={fadeUp}
          className="text-[30px] md:text-[40px] lg:text-[40px] mt-3 mb-5 leading-[1.15]"
          style={{
            fontFamily: fonts.headline,
            fontWeight: 500, color: colors.fg, letterSpacing: '-0.005em',
          }}>
          In 14 Days
        </Reveal>

        <Reveal as="div" variants={fadeUpSm}>
          <Rule color={colors.border} />
        </Reveal>

        <RevealGroup
          stagger={0.09}
          delayChildren={0.05}
          style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}
        >
          {items.map(item => (
            <motion.div
              key={item.n}
              variants={fadeUp}
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: cardBg, border: cardBorder, borderRadius: 12,
                padding: cardStyle === 'minimal' ? '20px 0' : 20,
                borderBottom: cardStyle === 'minimal' ? `1px solid ${colors.border}` : cardBorder,
                willChange: 'transform',
              }}
            >
              <div style={{
                fontFamily: '"Lato", system-ui, sans-serif',
                fontWeight: 700, fontSize: 13, color: colors.accent,
                letterSpacing: '0.08em', marginBottom: 10,
              }}>{item.n}</div>
              <div className="text-[19px] md:text-[22px]" style={{
                fontFamily: fonts.headline, fontWeight: 500,
                color: colors.fg, marginBottom: 6, letterSpacing: '-0.005em',
              }}>{item.t}</div>
              <div className="lg:text-[17px] lg:leading-[1.6]" style={{
                fontFamily: '"Lato", system-ui, sans-serif', fontSize: 15,
                lineHeight: 1.6, color: colors.muted,
              }}>{item.d}</div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </SectionFrame>
  );
}

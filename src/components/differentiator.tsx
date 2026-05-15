'use client';

import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel } from './primitives';
import { defaultTheme } from '@/lib/theme';
import { SectionFrame } from './section-frame';
import { Reveal } from './reveal';
import { ease, fadeUp, fadeUpSm } from '@/lib/motion';

export function Differentiator({ colors, fonts }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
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
      }}>§ 05</div>
      <SectionLabel muted={colors.muted}>Why different</SectionLabel>
    </div>
  );

  return (
    <SectionFrame
      id="why"
      className="px-6 pb-14 md:px-8"
      leftMarginContent={leftMargin}
      rightMarginContent={null}
    >
      <div className="mx-auto w-full max-w-[680px]">
        <Reveal as="div" className="lg:hidden" variants={fadeUpSm}>
          <SectionLabel muted={colors.muted}>Why different</SectionLabel>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: { transition: { delayChildren: 0.05, staggerChildren: 0.12 } },
          }}
          style={{
            marginTop: 20,
            background: colors.surface,
            padding: '24px 22px',
            position: 'relative',
          }}
        >
          {/* Accent bar grows top-to-bottom on enter */}
          <motion.div
            variants={{
              hidden: { scaleY: 0 },
              visible: { scaleY: 1, transition: { duration: 0.7, ease: ease.out } },
            }}
            style={{
              position: 'absolute',
              top: 0, bottom: 0, left: 0,
              width: 3,
              background: colors.accent,
              transformOrigin: '50% 0%',
            }}
            aria-hidden
          />
          <motion.div
            variants={fadeUp}
            className="text-[22px] md:text-[26px]"
            style={{
              fontFamily: fonts.headline, fontStyle: 'italic',
              lineHeight: 1.4, color: colors.fg,
              fontWeight: 400, letterSpacing: '-0.005em',
            }}
          >
            Agencies sell projects. SaaS sells seats. Neither is accountable to your outcome.
          </motion.div>
        </motion.div>

        <Reveal as="p"
          variants={fadeUpSm}
          className="text-base md:text-lg lg:text-[17px] lg:leading-[1.6]"
          style={{
            marginTop: 22,
            fontFamily: '"Lato", system-ui, sans-serif',
            lineHeight: 1.7, color: colors.fg,
          }}
        >
          I work one problem at a time. I build until it works. I don&rsquo;t move on until your team is actually using it.
        </Reveal>
      </div>
    </SectionFrame>
  );
}

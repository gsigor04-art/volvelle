'use client';

import React from 'react';
import { motion } from 'motion/react';
import { SectionLabel, Rule, CTA } from './primitives';
import { defaultTheme } from '@/lib/theme';
import { SectionFrame } from './section-frame';
import { Reveal } from './reveal';
import { ease, fadeUp, fadeUpSm } from '@/lib/motion';

export function FinalCTA({ colors, fonts, ctaPressed, onCTA }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts; ctaPressed: boolean; onCTA: () => void }) {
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
      }}>§ 07</div>
      <SectionLabel muted={colors.muted}>Get started</SectionLabel>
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
      }}>What you get</div>

      {['30 minutes', 'One clear answer', 'No proposal deck'].map((tag) => (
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
    <>
      <SectionFrame
        id="cta"
        className="px-6 pt-2 pb-0 md:px-8 md:pt-6"
        leftMarginContent={leftMargin}
        rightMarginContent={rightMargin}
      >
        {/* Section settles in on enter — slight scale + opacity */}
        <motion.div
          className="mx-auto w-full max-w-[680px]"
          initial={{ opacity: 0, scale: 0.985, y: 12 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: ease.out }}
        >
          <Reveal as="div" className="lg:hidden" variants={fadeUpSm}>
            <SectionLabel muted={colors.muted}>Get started</SectionLabel>
          </Reveal>

          <Reveal as="h2"
            variants={fadeUp}
            className="text-[34px] md:text-[44px] lg:text-[40px] lg:leading-[1.15] mt-3.5 mb-5 leading-[1.1]"
            style={{
              fontFamily: fonts.headline,
              fontWeight: 500, color: colors.fg, letterSpacing: '-0.01em',
            }}>
            Start with a Free<br />30-Minute Audit<span style={{ color: colors.accent }}>.</span>
          </Reveal>

          <Reveal as="p"
            variants={fadeUpSm}
            className="text-base md:text-lg lg:text-[17px] lg:leading-[1.6]"
            style={{
              fontFamily: '"Lato", system-ui, sans-serif',
              lineHeight: 1.7, color: colors.muted,
            }}>
            I&rsquo;ll identify where AI saves your team the most time right now and tell you exactly what to build first.
          </Reveal>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={{
              hidden: {},
              visible: { transition: { delayChildren: 0.1, staggerChildren: 0.08 } },
            }}
            style={{ marginTop: 22, marginBottom: 28 }}
          >
            <div className="text-[15px] md:text-[17px] lg:text-[17px] lg:leading-[1.6]" style={{
              fontFamily: '"Lato", system-ui, sans-serif',
              lineHeight: 2, color: colors.fg, fontWeight: 500,
            }}>
              <motion.div variants={fadeUpSm}>No pitch.</motion.div>
              <motion.div variants={fadeUpSm}>No proposal deck.</motion.div>
              <motion.div variants={fadeUpSm}>Just a clear answer.</motion.div>
            </div>
          </motion.div>

          <Reveal as="div" variants={fadeUpSm}>
            {/* Booking URL is configured in src/lib/config.ts (BOOKING_URL). */}
            <CTA accent={colors.accent} pressed={ctaPressed} onClick={onCTA} full={false} shimmer magnetic>
              Book Free Audit
            </CTA>
          </Reveal>

          <div style={{ height: 40 }} />
        </motion.div>
      </SectionFrame>

      <footer className="px-6 pb-0 md:px-8">
        <div className="mx-auto w-full max-w-[680px]">
          <Rule color={colors.border} />
          <div className="py-6 pb-10 md:py-8 md:pb-12" style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          }}>
            <div>
              <div style={{
                fontFamily: '"Lato", system-ui, sans-serif',
                fontWeight: 700, fontSize: 15, color: colors.fg,
              }}>igor<span style={{ color: colors.accent }}>.</span>build</div>
              <div style={{
                fontFamily: '"Lato", system-ui, sans-serif',
                fontSize: 13, color: colors.muted, marginTop: 4,
              }}>Freelance AI Builder</div>
            </div>
            <div style={{
              fontFamily: '"Lato", system-ui, sans-serif',
              fontSize: 11, color: colors.muted, letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>©&nbsp;2026</div>
          </div>
        </div>
      </footer>
    </>
  );
}

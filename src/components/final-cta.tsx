import React from 'react';
import { SectionLabel, Rule, CTA } from './primitives';
import { defaultTheme } from '@/lib/theme';

export function FinalCTA({ colors, fonts, ctaPressed, onCTA }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts; ctaPressed: boolean; onCTA: () => void }) {
  return (
    <section data-section="cta" className="px-6 pt-2 pb-0 md:px-8 md:pt-6">
      <div className="mx-auto w-full max-w-[640px]">
        <SectionLabel accent={colors.accent} muted={colors.muted}>Get started</SectionLabel>
        <h2 className="text-[34px] md:text-[44px] lg:text-[52px] mt-3.5 mb-5 leading-[1.1]" style={{
          fontFamily: fonts.headline,
          fontWeight: 500, color: colors.fg, letterSpacing: '-0.01em',
        }}>
          Start with a Free<br/>30-Minute Audit<span style={{ color: colors.accent }}>.</span>
        </h2>
        <p className="text-base md:text-lg" style={{
          fontFamily: '"Lato", system-ui, sans-serif',
          lineHeight: 1.7, color: colors.muted,
        }}>
          I&rsquo;ll identify where AI saves your team the most time right now and tell you exactly what to build first.
        </p>
        <div style={{ marginTop: 22, marginBottom: 28 }}>
          <div className="text-[15px] md:text-[17px]" style={{
            fontFamily: '"Lato", system-ui, sans-serif',
            lineHeight: 2, color: colors.fg, fontWeight: 500,
          }}>
            <div>No pitch.</div>
            <div>No proposal deck.</div>
            <div>Just a clear answer.</div>
          </div>
        </div>
        <div>
          {/* TODO: connect to Calendly / form provider */}
          <CTA accent={colors.accent} pressed={ctaPressed} onClick={onCTA} full={false}>
            Book Free Audit
          </CTA>
        </div>
        <div style={{ height: 40 }} />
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
    </section>
  );
}

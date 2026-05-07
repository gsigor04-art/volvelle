import React from 'react';
import { SectionLabel, CTA, Stat } from './primitives';
import { defaultTheme } from '@/lib/theme';

export function Hero({ colors, fonts, ctaPressed, onCTA }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts; ctaPressed: boolean; onCTA: () => void }) {
  return (
    <section data-section="hero" className="px-6 pt-16 pb-14 md:px-8">
      <div className="mx-auto w-full max-w-[640px]">
        <SectionLabel accent={colors.accent} muted={colors.muted}>Independent AI Engineer</SectionLabel>
        <h1 className="mt-5 text-[40px] leading-[1.08] md:text-[56px] lg:text-[72px]" style={{
          fontFamily: fonts.headline,
          fontWeight: 500,
          color: colors.fg,
          letterSpacing: '-0.01em',
        }}>
          I Build Custom<br/>
          AI Agents for<br/>
          Companies<span style={{ color: colors.accent }}>.</span>
        </h1>
        <p className="mt-6 mb-8 text-base md:text-lg leading-[1.7] max-w-[320px] md:max-w-[420px]" style={{
          fontFamily: '"Lato", system-ui, sans-serif',
          color: colors.muted,
        }}>
          For teams that want real automation — not demos, not experiments.
        </p>
        <div>
          <CTA accent={colors.accent} pressed={ctaPressed} onClick={onCTA} full={false}>
            Book Free Audit
          </CTA>
        </div>
        <div style={{ display: 'flex', gap: 18, marginTop: 36, alignItems: 'center' }}>
          <Stat n="14" label="Day delivery" colors={colors} fonts={fonts} />
          <div style={{ width: 1, height: 28, background: colors.border }} />
          <Stat n="01" label="Problem at a time" colors={colors} fonts={fonts} />
          <div style={{ width: 1, height: 28, background: colors.border }} />
          <Stat n="∞" label="Iteration" colors={colors} fonts={fonts} />
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { SectionLabel } from './primitives';
import { defaultTheme } from '@/lib/theme';

export function Differentiator({ colors, fonts }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
  return (
    <section data-section="why" className="px-6 pb-14 md:px-8">
      <div className="mx-auto w-full max-w-[640px]">
        <SectionLabel accent={colors.accent} muted={colors.muted}>Why different</SectionLabel>
        <div style={{
          marginTop: 20,
          background: colors.surface,
          borderLeft: `3px solid ${colors.accent}`,
          padding: '24px 22px',
        }}>
          <div className="text-[22px] md:text-[26px]" style={{
            fontFamily: fonts.headline, fontStyle: 'italic',
            lineHeight: 1.4, color: colors.fg,
            fontWeight: 400, letterSpacing: '-0.005em',
          }}>
            Agencies sell projects. SaaS sells seats. Neither is accountable to your outcome.
          </div>
        </div>
        <p className="text-base md:text-lg" style={{
          marginTop: 22,
          fontFamily: '"Lato", system-ui, sans-serif',
          lineHeight: 1.7, color: colors.fg,
        }}>
          I work one problem at a time. I build until it works. I don&rsquo;t move on until your team is actually using it.
        </p>
      </div>
    </section>
  );
}

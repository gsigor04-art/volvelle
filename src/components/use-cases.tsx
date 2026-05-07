import React from 'react';
import { SectionLabel, Rule } from './primitives';
import { defaultTheme } from '@/lib/theme';

export function UseCases({ colors, fonts }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
  const cases = [
    'Internal ops assistant',
    'Sales follow-up automation',
    'Client onboarding',
    'Weekly reporting',
    'Process copilots for ops teams',
  ];
  return (
    <section data-section="cases" className="px-6 pb-14 md:px-8">
      <div className="mx-auto w-full max-w-[640px]">
        <SectionLabel accent={colors.accent} muted={colors.muted}>Example use cases</SectionLabel>
        <h2 className="text-[30px] md:text-[40px] lg:text-[48px] mt-3 mb-5 leading-[1.15]" style={{
          fontFamily: fonts.headline,
          fontWeight: 500, color: colors.fg,
        }}>Where this fits.</h2>
        <Rule color={colors.border} />
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>
          {cases.map((c, i) => (
            <div key={i} className="text-[17px] md:text-[19px] py-[18px] md:py-[22px]" style={{
              display: 'flex', alignItems: 'center', gap: 14,
              borderBottom: i < cases.length - 1 ? `1px solid ${colors.border}` : 'none',
              fontFamily: '"Lato", system-ui, sans-serif',
              color: colors.fg,
            }}>
              <span className="text-[18px] md:text-[20px]" style={{ color: colors.accent, lineHeight: 1, width: 16 }}>→</span>
              <span style={{ flex: 1 }}>{c}</span>
              <span style={{
                fontFamily: '"Lato", system-ui, sans-serif',
                fontSize: 11, color: colors.muted, letterSpacing: '0.08em',
              }}>{String(i + 1).padStart(2,'0')}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

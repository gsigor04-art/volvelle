import React from 'react';
import { SectionLabel, Rule } from './primitives';
import { defaultTheme } from '@/lib/theme';

export function Promise({ colors, fonts, cardStyle }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts; cardStyle: 'outlined' | 'filled' | 'minimal' }) {
  const items = [
    { n: '01', t: 'Workflow audit', d: 'Of your highest-friction internal process. We map every step.' },
    { n: '02', t: 'Working AI prototype', d: 'Built for that exact process. Tested with your real data.' },
    { n: '03', t: 'Deployment plan', d: 'Your team runs it without me. Documentation included.' },
  ];
  const cardBg = cardStyle === 'filled' ? colors.surface : 'transparent';
  const cardBorder = cardStyle === 'minimal' ? 'none' : `1px solid ${colors.border}`;
  
  return (
    <section data-section="promise" className="px-6 pb-14 md:px-8">
      <div className="mx-auto w-full max-w-[640px]">
        <SectionLabel accent={colors.accent} muted={colors.muted}>What you get</SectionLabel>
        <h2 className="text-[30px] md:text-[40px] lg:text-[48px] mt-3 mb-5 leading-[1.15]" style={{
          fontFamily: fonts.headline,
          fontWeight: 500, color: colors.fg, letterSpacing: '-0.005em',
        }}>In 14 Days</h2>
        <Rule color={colors.border} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
          {items.map(item => (
            <div key={item.n} style={{
              background: cardBg, border: cardBorder, borderRadius: 12,
              padding: cardStyle === 'minimal' ? '20px 0' : 20,
              borderBottom: cardStyle === 'minimal' ? `1px solid ${colors.border}` : cardBorder,
            }}>
              <div style={{
                fontFamily: '"Lato", system-ui, sans-serif',
                fontWeight: 700, fontSize: 13, color: colors.accent,
                letterSpacing: '0.08em', marginBottom: 10,
              }}>{item.n}</div>
              <div className="text-[19px] md:text-[22px]" style={{
                fontFamily: fonts.headline, fontWeight: 500,
                color: colors.fg, marginBottom: 6, letterSpacing: '-0.005em',
              }}>{item.t}</div>
              <div style={{
                fontFamily: '"Lato", system-ui, sans-serif', fontSize: 15,
                lineHeight: 1.6, color: colors.muted,
              }}>{item.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

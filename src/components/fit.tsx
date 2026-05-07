import React from 'react';
import { SectionLabel, Rule } from './primitives';
import { defaultTheme } from '@/lib/theme';

export function Fit({ colors, fonts }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
  const items = [
    'You have repetitive internal work that shouldn’t require a human.',
    'You’ve tried AI tools but got generic outputs.',
    'You need automation built around your real workflow.',
  ];
  return (
    <section data-section="fit" className="px-6 pb-14 md:px-8">
      <div className="mx-auto w-full max-w-[640px]">
        <SectionLabel accent={colors.accent} muted={colors.muted}>Who this is for</SectionLabel>
        <h2 className="text-[30px] md:text-[40px] lg:text-[48px] mt-3 mb-5 leading-[1.15]" style={{
          fontFamily: fonts.headline,
          fontWeight: 500, color: colors.fg,
        }}>If you nod three times, we should talk.</h2>
        <Rule color={colors.border} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 28 }}>
          {items.map((t, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ flexShrink: 0, marginTop: 3 }}>
                <svg width="20" height="20" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="9.5" fill="none" stroke={colors.accent} strokeWidth="1"/>
                  <path d="M5.5 10.5l3 3 6-6.5" stroke={colors.accent} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div style={{
                fontFamily: '"Lato", system-ui, sans-serif',
                fontSize: 16, lineHeight: 1.65, color: colors.fg,
              }}>{t}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

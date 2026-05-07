import React from 'react';
import { SectionLabel, Rule } from './primitives';
import { defaultTheme } from '@/lib/theme';

export function Process({ colors, fonts }: { colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
  const steps = [
    { n: '01', t: 'Audit', d: 'Map your workflow and identify the highest-leverage automation points.' },
    { n: '02', t: 'Build', d: 'Custom AI skills fitted to your operations.' },
    { n: '03', t: 'Deploy', d: 'Integrated, tested, used in real conditions.' },
    { n: '04', t: 'Optimize', d: 'Iterate on results. The system improves as your team uses it.' },
  ];
  return (
    <section data-section="process" className="px-6 pb-14 md:px-8">
      <div className="mx-auto w-full max-w-[640px]">
        <SectionLabel accent={colors.accent} muted={colors.muted}>How I work</SectionLabel>
        <h2 className="text-[30px] md:text-[40px] lg:text-[48px] mt-3 mb-5 leading-[1.15]" style={{
          fontFamily: fonts.headline,
          fontWeight: 500, color: colors.fg,
        }}>A four-step engagement.</h2>
        <Rule color={colors.border} />
        <div style={{ marginTop: 8 }}>
          {steps.map((s, i) => (
            <div key={s.n}>
              <div style={{ padding: '24px 0', display: 'flex', gap: 18 }}>
                <div style={{
                  fontFamily: '"Lato", system-ui, sans-serif',
                  fontWeight: 700, fontSize: 13, color: colors.accent,
                  letterSpacing: '0.08em', paddingTop: 6, width: 28, flexShrink: 0,
                }}>{s.n}</div>
                <div style={{ flex: 1 }}>
                  <div className="text-[22px] md:text-[26px]" style={{
                    fontFamily: fonts.headline, fontWeight: 500,
                    color: colors.fg, marginBottom: 8, letterSpacing: '-0.005em',
                  }}>{s.t}</div>
                  <div style={{
                    fontFamily: '"Lato", system-ui, sans-serif', fontSize: 15,
                    lineHeight: 1.65, color: colors.muted,
                  }}>{s.d}</div>
                </div>
              </div>
              {i < steps.length - 1 && <Rule color={colors.border} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

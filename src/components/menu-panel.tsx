import React from 'react';
import { SectionLabel } from './primitives';
import { defaultTheme } from '@/lib/theme';

export function MenuPanel({ open, onClose, onJump, colors, fonts }: { open: boolean; onClose: () => void; onJump: (id: string) => void; colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
  const items = [
    { id: 'promise', label: 'The 14-Day Promise' },
    { id: 'fit', label: 'Who This Is For' },
    { id: 'process', label: 'How I Work' },
    { id: 'why', label: 'Why Different' },
    { id: 'use-cases', label: 'Use Cases' },
    { id: 'cta', label: 'Book an Audit' },
  ];
  return (
    <nav
      id="menu-panel"
      role="navigation"
      className="fixed left-0 right-0 bottom-0 z-40 transition-all duration-[220ms] ease-out motion-reduce:transition-none motion-reduce:transform-none"
      style={{
        top: 53, // below the sticky nav; fixed so the panel tracks the viewport even when opened mid-scroll
        background: colors.bg,
        pointerEvents: open ? 'auto' : 'none',
        opacity: open ? 1 : 0,
        transform: open ? 'translateY(0)' : 'translateY(-8px)',
      }}>
      <div className="mx-auto w-full max-w-[680px]">
        <div style={{ padding: '24px 20px 0' }} className="md:px-8">
          <SectionLabel muted={colors.muted}>Sections</SectionLabel>
        </div>
        <div style={{ marginTop: 16 }}>
          {items.map((item, i) => (
            <button
              key={item.id}
              onClick={() => { onJump(item.id); onClose(); }}
              className="flex w-full items-center justify-between appearance-none bg-transparent cursor-pointer border-none px-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset md:px-8"
              style={{
                borderTop: `1px solid ${colors.border}`,
                fontFamily: fonts.headline, fontSize: 22, fontWeight: 500,
                color: colors.fg,
                borderBottom: i === items.length - 1 ? `1px solid ${colors.border}` : 'none',
                // @ts-expect-error - Custom CSS variable for Tailwind
                '--tw-ring-color': colors.accent,
              }}>
              <span style={{
                color: colors.accent,
                fontFamily: '"Lato", system-ui, sans-serif',
                fontSize: 12, fontWeight: 600, letterSpacing: '0.12em',
                width: 32,
              }}>{String(i + 1).padStart(2,'0')}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              <svg width="14" height="14" viewBox="0 0 14 14">
                <path d="M3 7h8M7 3l4 4-4 4" stroke={colors.muted} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          ))}
        </div>
        <div className="px-5 py-6 md:px-8" style={{ color: colors.muted,
          fontFamily: '"Lato", system-ui, sans-serif', fontSize: 13, lineHeight: 1.6 }}>
          Independent AI builder. Currently booking projects for Q3 2026.
        </div>
      </div>
    </nav>
  );
}

import React from 'react';
import { defaultTheme } from '@/lib/theme';

export function SectionLabel({ children, muted }: { children: React.ReactNode; muted: string }) {
  return (
    <div style={{
      fontFamily: '"Lato", system-ui, sans-serif',
      fontWeight: 600, fontSize: 11, letterSpacing: '0.18em',
      color: muted, textTransform: 'uppercase',
    }}>
      {children}
    </div>
  );
}

export function Rule({ color }: { color: string }) {
  return <div style={{ height: 1, background: color, width: '100%' }} />;
}

export function CTA({ children, accent, onClick, pressed, full = true }: { children: React.ReactNode; accent: string; onClick: () => void; pressed: boolean; full?: boolean }) {
  return (
    <button
      onClick={onClick}
      onMouseDown={() => {}}
      className="focus-visible:ring-2 focus-visible:ring-offset-2 outline-none"
      style={{
        width: full ? '100%' : 'auto',
        appearance: 'none', border: 'none', cursor: 'pointer',
        background: pressed ? shade(accent, -0.12) : accent,
        color: '#fff',
        fontFamily: '"Lato", system-ui, sans-serif',
        fontWeight: 600, fontSize: 15, letterSpacing: '0.01em',
        padding: '14px 20px', borderRadius: 6,
        transition: 'background 120ms ease, transform 80ms ease',
        transform: pressed ? 'scale(0.985)' : 'scale(1)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        // @ts-expect-error - Custom CSS variable for Tailwind
        '--tw-ring-color': accent,
      }}>
      {children}
      <svg width="14" height="14" viewBox="0 0 14 14" style={{ marginLeft: 2 }}>
        <path d="M2 7h10M8 3l4 4-4 4" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

// darken / lighten a hex color
export function shade(hex: string, amt: number) {
  const h = hex.replace('#','');
  const num = parseInt(h, 16);
  let r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
  const adj = (c: number) => Math.max(0, Math.min(255, Math.round(c + (amt < 0 ? c * amt : (255 - c) * amt))));
  r = adj(r); g = adj(g); b = adj(b);
  return '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join('');
}

export function Stat({ n, label, colors, fonts }: { n: string; label: string; colors: typeof defaultTheme.colors; fonts: typeof defaultTheme.fonts }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontFamily: fonts.headline, fontSize: 22, fontWeight: 500, color: colors.fg, lineHeight: 1 }}>{n}</span>
      <span style={{ fontFamily: '"Lato", system-ui, sans-serif', fontSize: 11, color: colors.muted, letterSpacing: '0.04em' }}>{label}</span>
    </div>
  );
}

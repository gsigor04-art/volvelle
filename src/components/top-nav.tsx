'use client';

import React from 'react';
import { motion } from 'motion/react';
import { defaultTheme } from '@/lib/theme';
import { CTA } from './primitives';

export function TopNav({
  onMenu,
  menuOpen,
  colors,
  onJump,
  ctaPressed,
  onCTA,
  scrolled = false,
}: {
  onMenu: () => void;
  menuOpen: boolean;
  colors: typeof defaultTheme.colors;
  onJump?: (id: string) => void;
  ctaPressed?: boolean;
  onCTA?: () => void;
  scrolled?: boolean;
}) {
  return (
    <motion.div
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      style={{
        borderBottom: `1px solid ${scrolled ? colors.border : 'transparent'}`,
        background: scrolled ? 'rgba(255,255,255,0.78)' : colors.bg,
        backdropFilter: scrolled ? 'saturate(180%) blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'saturate(180%) blur(12px)' : 'none',
        transition: 'background 200ms ease, border-color 200ms ease, padding 220ms ease, backdrop-filter 220ms ease',
      }}
      className={`sticky top-0 z-50 w-full px-5 md:px-8 ${scrolled ? 'py-2' : 'py-3.5'}`}
    >
      <div className="mx-auto flex w-full max-w-[680px] lg:max-w-[1200px] items-center justify-between">
        <div style={{
          fontFamily: '"Lato", system-ui, sans-serif',
          fontWeight: 700, fontSize: 16, letterSpacing: '-0.01em',
          color: colors.fg,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          igor<span style={{ color: colors.accent }}>.</span>build
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6" style={{
          fontFamily: '"Lato", system-ui, sans-serif',
          fontWeight: 600, fontSize: 14, color: colors.fg,
        }}>
          <button onClick={() => onJump && onJump('promise')} className="cursor-pointer appearance-none bg-transparent border-none p-0 outline-none hover:opacity-70 transition-opacity">
            Approach
          </button>
          <button onClick={() => onJump && onJump('process')} className="cursor-pointer appearance-none bg-transparent border-none p-0 outline-none hover:opacity-70 transition-opacity">
            Process
          </button>
          <button onClick={() => onJump && onJump('use-cases')} className="cursor-pointer appearance-none bg-transparent border-none p-0 outline-none hover:opacity-70 transition-opacity">
            Examples
          </button>
          {onCTA && (
            <div style={{ transform: 'scale(0.9)', transformOrigin: 'right center' }}>
              <CTA accent={colors.accent} pressed={ctaPressed || false} onClick={() => onJump ? onJump('cta') : onCTA()} full={false}>
                Book a call
              </CTA>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={onMenu}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="menu-panel"
          className="lg:hidden flex flex-col gap-1 appearance-none bg-transparent border-none p-2 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded"
          style={{ color: colors.fg, '--tw-ring-color': colors.accent } as React.CSSProperties}>
          <span style={{
            width: 18, height: 1.5, background: colors.fg,
            transition: 'transform 200ms', transformOrigin: 'left center',
            transform: menuOpen ? 'rotate(45deg) translate(2px, -1px)' : 'none',
          }} />
          <span style={{
            width: 18, height: 1.5, background: colors.fg,
            opacity: menuOpen ? 0 : 1, transition: 'opacity 150ms',
          }} />
          <span style={{
            width: 18, height: 1.5, background: colors.fg,
            transition: 'transform 200ms', transformOrigin: 'left center',
            transform: menuOpen ? 'rotate(-45deg) translate(2px, 1px)' : 'none',
          }} />
        </button>
      </div>
    </motion.div>
  );
}

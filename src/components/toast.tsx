'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { defaultTheme } from '@/lib/theme';

export function Toast({ visible, colors }: { visible: boolean; colors: typeof defaultTheme.colors }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.8 }}
          className="fixed left-4 right-4 bottom-6 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-[400px] z-[60] pointer-events-none"
        >
          <div
            className="flex items-center gap-3 rounded-[10px] py-3.5 px-4 shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
            style={{ background: colors.fg, color: colors.bg }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" style={{ flexShrink: 0 }}>
              <circle cx="10" cy="10" r="9" fill={colors.accent} />
              <path d="M5.5 10.5l3 3 6-6.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ flex: 1, fontFamily: '"Lato", system-ui, sans-serif', fontSize: 14 }}>
              <div style={{ fontWeight: 600 }}>Audit request received</div>
              <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>Igor will reply within 24h</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function CurrentlyReading({
  activeSection,
  colors,
}: {
  activeSection: string;
  colors: { accent: string };
  fonts: { headline: string };
}) {
  const sections = [
    { id: 'promise', label: 'Approach' },
    { id: 'process', label: 'Process' },
    { id: 'use-cases', label: 'Examples' },
  ];

  return (
    <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{
        fontFamily: '"Lato", system-ui, sans-serif',
        color: '#888',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        fontSize: 11,
        fontWeight: 600,
        marginBottom: 8,
      }}>Currently reading</div>
      {sections.map(s => {
        const isActive = activeSection === s.id;
        return (
          <motion.div
            key={s.id}
            animate={{
              color: isActive ? colors.accent : '#888',
              opacity: isActive ? 1 : 0.4,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            style={{
              fontFamily: '"Lato", system-ui, sans-serif',
              fontSize: 11,
              fontWeight: isActive ? 600 : 400,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              position: 'relative',
            }}
          >
            <AnimatePresence mode="wait">
              {isActive && (
                <motion.span
                  key="arrow"
                  layoutId="reading-arrow"
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                  style={{ display: 'inline-block' }}
                >
                  &rarr;
                </motion.span>
              )}
            </AnimatePresence>
            {s.label}
          </motion.div>
        );
      })}
    </div>
  );
}

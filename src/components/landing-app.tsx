'use client';

import React, { useState, useEffect } from 'react';
import { defaultTheme } from '@/lib/theme';
import { TopNav } from './top-nav';
import { MenuPanel } from './menu-panel';
import { Hero } from './hero';
import { Promise as PromiseSection } from './promise';
import { Fit } from './fit';
import { Process } from './process';
import { Differentiator } from './differentiator';
import { UseCases } from './use-cases';
import { FinalCTA } from './final-cta';
import { Toast } from './toast';

export function LandingApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pressedHero, setPressedHero] = useState(false);
  const [pressedFinal, setPressedFinal] = useState(false);
  const [toast, setToast] = useState(false);
  const [totalH, setTotalH] = useState(1);
  const [scrollY, setScrollY] = useState(0);

  const colors = defaultTheme.colors;
  const fonts = defaultTheme.fonts;

  const handleCTA = (which: 'hero' | 'final') => {
    if (which === 'hero') { setPressedHero(true); setTimeout(() => setPressedHero(false), 180); }
    if (which === 'final') { setPressedFinal(true); setTimeout(() => setPressedFinal(false), 180); }
    setToast(true);
    setTimeout(() => setToast(false), 2400);
  };

  const jumpTo = (id: string) => {
    // Instead of ref-based scroll, we scroll the window document since there's no fixed container.
    const el = document.querySelector(`[data-section="${id}"]`);
    if (el) {
      // offset for the sticky header
      const y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setMenuOpen(false); // Close menu if open
  };

  useEffect(() => {
    const calc = () => setTotalH(Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
    calc();
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', calc);
    // Initial call
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', calc);
    };
  }, []);

  // Reading progress (subtle bar under nav)
  const progress = Math.max(0, Math.min(1, scrollY / totalH));

  return (
    <div style={{
      width: '100%', minHeight: '100vh', position: 'relative',
      background: colors.bg, color: colors.fg,
      fontFamily: '"Lato", system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
    }}>
      <TopNav onMenu={() => setMenuOpen(o => !o)} menuOpen={menuOpen} colors={colors} onJump={jumpTo} ctaPressed={pressedHero} onCTA={() => handleCTA('hero')} />
      
      {/* Reading progress */}
      <div style={{
        position: 'fixed', top: '53px', left: 0, height: 1.5,
        width: `${progress * 100}%`, background: colors.accent,
        zIndex: 40, transition: 'width 80ms linear',
      }} className="md:top-[57px]" /> {/* taller nav on md padding */}

      <MenuPanel open={menuOpen} onClose={() => setMenuOpen(false)} onJump={jumpTo} colors={colors} fonts={fonts} />

      <main>
        <Hero colors={colors} fonts={fonts} ctaPressed={pressedHero} onCTA={() => handleCTA('hero')} />
        <PromiseSection colors={colors} fonts={fonts} cardStyle={defaultTheme.cardStyle} />
        <Fit colors={colors} fonts={fonts} />
        <Process colors={colors} fonts={fonts} />
        <Differentiator colors={colors} fonts={fonts} />
        <UseCases colors={colors} fonts={fonts} />
        <FinalCTA colors={colors} fonts={fonts} ctaPressed={pressedFinal} onCTA={() => handleCTA('final')} />
      </main>

      <Toast visible={toast} colors={colors} />
    </div>
  );
}

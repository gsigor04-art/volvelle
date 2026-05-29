'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import type Lenis from 'lenis';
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
import { BOOKING_URL } from '@/lib/config';

type LenisWindow = Window & { __lenis?: Lenis };

export function LandingApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pressedHero, setPressedHero] = useState(false);
  const [pressedFinal, setPressedFinal] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [activeSection, setActiveSection] = useState('hero');

  const colors = defaultTheme.colors;
  const fonts = defaultTheme.fonts;
  const reduce = useReducedMotion();

  // Springed reading progress — replaces the old linear width transition.
  const { scrollYProgress } = useScroll();
  const progressSpring = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Open the real booking page. Brief press feedback, then navigate.
  // No success UI is shown here — the booking tool owns confirmation, so we
  // never claim a request landed when it hasn't.
  const openBooking = (which: 'hero' | 'final') => {
    if (which === 'hero') { setPressedHero(true); setTimeout(() => setPressedHero(false), 180); }
    if (which === 'final') { setPressedFinal(true); setTimeout(() => setPressedFinal(false), 180); }
    if (typeof window !== 'undefined') {
      window.open(BOOKING_URL, '_blank', 'noopener,noreferrer');
    }
  };

  const jumpTo = (id: string) => {
    const el = document.querySelector(`[data-section="${id}"]`);
    if (!el) {
      setMenuOpen(false);
      return;
    }
    const lenis = (window as LenisWindow).__lenis;
    if (lenis) {
      // Lenis owns the scroll — use its API so animation stays smooth.
      lenis.scrollTo(el as HTMLElement, { offset: -70, duration: 1.0 });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('data-section');
          if (id) setActiveSection(id);
        }
      });
    }, { rootMargin: '-30% 0px -50% 0px' });

    document.querySelectorAll('section[data-section]').forEach(el => observer.observe(el));

    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div style={{
      width: '100%', minHeight: '100vh', position: 'relative',
      background: colors.bg, color: colors.fg,
      fontFamily: '"Lato", system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
    }}>
      <TopNav
        onMenu={() => setMenuOpen(o => !o)}
        menuOpen={menuOpen}
        colors={colors}
        onJump={jumpTo}
        ctaPressed={pressedHero}
        onCTA={() => openBooking('hero')}
        scrolled={scrolled}
      />

      {/* Reading progress — springed origin-left scale */}
      <motion.div
        style={{
          position: 'fixed',
          top: '53px',
          left: 0,
          right: 0,
          height: 1.5,
          background: colors.accent,
          zIndex: 40,
          transformOrigin: '0% 50%',
          scaleX: reduce ? scrollYProgress : progressSpring,
        }}
        className="md:top-[57px]"
        aria-hidden
      />

      <MenuPanel open={menuOpen} onClose={() => setMenuOpen(false)} onJump={jumpTo} colors={colors} fonts={fonts} />

      <main>
        <Hero colors={colors} fonts={fonts} ctaPressed={pressedHero} onCTA={() => openBooking('hero')} activeSection={activeSection} />
        <PromiseSection colors={colors} fonts={fonts} cardStyle={defaultTheme.cardStyle} />
        <Fit colors={colors} fonts={fonts} />
        <Process colors={colors} fonts={fonts} />
        <Differentiator colors={colors} fonts={fonts} />
        <UseCases colors={colors} fonts={fonts} />
        <FinalCTA colors={colors} fonts={fonts} ctaPressed={pressedFinal} onCTA={() => openBooking('final')} />
      </main>
    </div>
  );
}

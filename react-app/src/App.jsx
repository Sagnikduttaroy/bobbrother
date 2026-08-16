import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { MouseSpotlight } from './components/common/MouseSpotlight';
import { GrainOverlay } from './components/common/GrainOverlay';
import { Loader } from './components/site/Loader';
import { Navbar } from './components/site/Navbar';
import { Hero } from './components/site/Hero';
import { Marquee } from './components/site/Marquee';
import { About } from './components/site/About';
import { Services } from './components/site/Services';
import { Gallery } from './components/site/Gallery';
import { Transformations } from './components/site/Transformations';
import { Trainers } from './components/site/Trainers';
import { PopularTimes } from './components/site/PopularTimes';
import { Calculator } from './components/site/Calculator';
import { Pricing } from './components/site/Pricing';
import { Protocol } from './components/site/Protocol';
import { Reviews } from './components/site/Reviews';
import { FAQ } from './components/site/FAQ';
import { Contact } from './components/site/Contact';
import { Footer } from './components/site/Footer';
import { FloatingActions } from './components/site/FloatingActions';

export function App() {
  const [loaded, setLoaded] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('tfw_theme') || 'dark');
  const [isTrialOpen, setIsTrialOpen] = useState(false);

  // Initialize Lenis Smooth Scroll (Desktop only for native mobile touch performance)
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 768) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Theme Handling
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('tfw_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative selection:bg-accent selection:text-white overflow-x-hidden">
      {/* SPOTLIGHT GLOW & FILM GRAIN */}
      <MouseSpotlight />
      <GrainOverlay />

      {/* 3.6S PRELOADER */}
      <Loader onComplete={() => setLoaded(true)} />

      {/* MAIN SITE */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenTrial={() => setIsTrialOpen(true)}
      />

      <main className="w-full overflow-hidden">
        <Hero onOpenTrial={() => setIsTrialOpen(true)} />
        <Marquee />
        <About />
        <Services />
        <Gallery />
        <Transformations />
        <Trainers />
        <PopularTimes />
        <Calculator />
        <Pricing />
        <Protocol />
        <Reviews />
        <FAQ />
        <Contact
          isTrialModalOpen={isTrialOpen}
          onCloseTrialModal={() => setIsTrialOpen(false)}
          onOpenTrialModal={() => setIsTrialOpen(true)}
        />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import { Sun, Moon, Menu, X, Phone, Zap } from 'lucide-react';
import { GYM_DATA } from '../../data/content';

export const Navbar = ({ theme, toggleTheme, onOpenTrial }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Programs', href: '#services' },
    { label: 'Arena', href: '#gallery' },
    { label: 'Results', href: '#transformations' },
    { label: 'Coaches', href: '#trainers' },
    { label: 'Diet Calc', href: '#calculator' },
    { label: 'Memberships', href: '#pricing' },
    { label: 'Location', href: '#location' },
  ];

  return (
    <>
      {/* TOP ANNOUNCEMENT TICKER */}
      <div className="bg-surface border-b border-border py-1 px-3 text-[8.5px] sm:text-[9.5px] font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap">
        <span className="bg-accent/15 border border-accent/40 text-accent px-1.5 py-0.5 rounded-sm flex items-center gap-1 shrink-0">
          ● 24/7 LIVE
        </span>
        <span>OPEN 24 HOURS · 365 DAYS · 4.9★ GOOGLE · NEWTOWN</span>
      </div>

      {/* STICKY GLASS NAVBAR */}
      <nav className="sticky top-0 z-40 bg-glass/95 backdrop-blur-xl border-b border-border py-2 sm:py-3 px-3 sm:px-6 lg:px-10 flex items-center justify-between transition-all w-full">
        
        {/* LOGO */}
        <a href="#" className="flex flex-col shrink min-w-0">
          <div className="font-display text-base sm:text-xl lg:text-2xl text-foreground tracking-tight leading-none uppercase truncate">
            THE FITNESS<span className="text-accent">WORLD</span>
          </div>
          <div className="font-mono text-[7px] sm:text-[8px] text-accent-gold tracking-wider uppercase font-bold mt-0.5 truncate">
            LOHAR PUL · NEW TOWN
          </div>
        </a>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* THEME TOGGLE */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-surface border border-border flex items-center justify-center text-foreground hover:border-accent transition-colors"
          >
            {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
          </button>

          {/* CALL BUTTON (DESKTOP) */}
          <a
            href={GYM_DATA.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 bg-surface border border-border hover:border-accent-gold text-foreground text-xs font-mono font-bold px-3 py-1.5 rounded transition-all"
          >
            <Phone size={12} className="text-accent-gold" />
            <span>097759 95300</span>
          </a>

          {/* TRIAL PASS CTA BUTTON */}
          <button
            type="button"
            onClick={onOpenTrial}
            className="bg-accent hover:bg-accent-hover text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 sm:px-3.5 py-1.5 rounded shadow-[0_2px_10px_rgba(255,59,48,0.35)] transition-all flex items-center gap-1 whitespace-nowrap"
          >
            <span>Free Pass</span>
            <Zap size={11} className="fill-white" />
          </button>

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            className="lg:hidden w-7 h-7 sm:w-8 sm:h-8 rounded bg-surface border border-border flex items-center justify-center text-foreground hover:border-accent transition-colors"
          >
            {mobileMenuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </nav>

      {/* MOBILE FULL-SCREEN DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[48px] bottom-0 bg-background/98 backdrop-blur-2xl z-50 p-6 flex flex-col justify-between overflow-y-auto">
          <div className="flex flex-col gap-3 text-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-condensed text-xl uppercase tracking-wider text-foreground border-b border-border/50 pb-2 hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-4 border-t border-border">
            <a
              href={GYM_DATA.phoneHref}
              className="bg-surface border border-border text-foreground font-mono text-xs font-bold uppercase py-2.5 rounded text-center"
            >
              📞 Call 097759 95300
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrial();
              }}
              className="bg-accent text-white font-mono text-xs font-extrabold uppercase py-2.5 rounded text-center shadow-lg"
            >
              Claim Free 1-Day Trial ⚡
            </button>
          </div>
        </div>
      )}
    </>
  );
};

import React from 'react';
import { Chapter } from '../common/Chapter';
import { Counter } from '../common/Counter';
import { Reveal } from '../common/Reveal';
import { GYM_DATA } from '../../data/content';

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 max-w-[1320px] mx-auto">
      <Chapter
        index="01"
        kicker="THE MANIFESTO"
        title="BUILT IN NEW TOWN. FORGED BY THE GRIND."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        {/* TEXT COLUMN */}
        <Reveal>
          <div className="space-y-6 text-muted-foreground text-base sm:text-lg leading-relaxed">
            <p>
              Located at Thakdari Road near Loha Pul in Action Area I, <strong className="text-foreground">The Fitness World</strong> is Newtown's most celebrated 24/7 fitness center. We built an environment where beginners feel empowered, athletes push past plateaus, and everyone has access to professional equipment and elite coaching.
            </p>
            <p>
              With <strong className="text-foreground">24/7/365 non-stop access</strong>, your workout never has to wait for gym opening hours. Plus, every membership includes personalized form guidance from certified floor trainers and free science-backed nutrition diet charts.
            </p>
          </div>

          {/* COUNTERS */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 mt-10">
            {GYM_DATA.aboutStats.map((st) => (
              <div key={st.label} className="bg-card border border-border rounded-lg p-5 sm:p-6 hover:border-accent transition-all">
                <div className="font-display text-4xl sm:text-5xl text-accent leading-none mb-2">
                  <Counter to={st.value} decimals={st.decimals} suffix={st.suffix} />
                </div>
                <div className="text-xs sm:text-sm font-bold text-foreground">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* EDITORIAL PHOTO CARD */}
        <Reveal delay={0.2}>
          <div className="relative rounded-xl overflow-hidden border border-border-medium shadow-glow-red group">
            {/* CORNER BRACKETS */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent pointer-events-none z-10" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent pointer-events-none z-10" />

            <img
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2070&auto=format&fit=crop"
              alt="The Fitness World Newtown Arena"
              className="w-full aspect-[4/5] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8">
              <div className="font-mono text-xs text-accent-gold uppercase tracking-wider font-extrabold mb-1">
                // THAKDARI ROAD, ACTION AREA 1
              </div>
              <div className="font-condensed text-2xl sm:text-3xl text-white uppercase tracking-wide">
                12,000 SQ.FT OF RAW IRON &amp; RECOVERY
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

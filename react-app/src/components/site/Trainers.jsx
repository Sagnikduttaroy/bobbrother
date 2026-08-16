import React from 'react';
import { Chapter } from '../common/Chapter';
import { Reveal } from '../common/Reveal';
import { GYM_DATA } from '../../data/content';
import { ArrowUpRight } from 'lucide-react';

export const Trainers = () => {
  return (
    <section id="trainers" className="py-24 px-6 lg:px-12 max-w-[1320px] mx-auto border-t border-border">
      <Chapter
        index="05"
        kicker="THE COACHES"
        title="LED BY CERTIFIED ELITE COACHES"
        sub="Every coach at The Fitness World brings national certifications (K11, ACE, ACSM) and proven transformation records."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {GYM_DATA.trainers.map((t, idx) => (
          <Reveal key={t.name} delay={idx * 0.1}>
            <div className="bg-card border border-border hover:border-accent rounded-lg overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1.5">
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                />
              </div>

              <div className="p-7 flex flex-col flex-grow text-center">
                <h3 className="font-condensed text-3xl text-foreground uppercase tracking-wide mb-1">
                  {t.name}
                </h3>
                <div className="font-mono text-xs text-accent uppercase font-bold mb-3">
                  {t.role}
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed mb-6 flex-grow">
                  {t.certs}
                </p>

                <a
                  href={`https://wa.me/${GYM_DATA.whatsappNumber}?text=Hi%20The%20Fitness%20World%2C%20I%20want%20to%20book%20a%20session%20with%20Coach%20${encodeURIComponent(t.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface hover:bg-accent-gold hover:text-black border border-border-medium hover:border-accent-gold text-foreground font-mono text-xs font-bold uppercase tracking-wider py-3 rounded-sm text-center transition-all inline-flex items-center justify-center gap-1.5"
                >
                  <span>Book Session on WhatsApp</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

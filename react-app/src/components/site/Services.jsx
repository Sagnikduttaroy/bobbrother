import React, { useState } from 'react';
import { Chapter } from '../common/Chapter';
import { Reveal } from '../common/Reveal';
import { GYM_DATA } from '../../data/content';
import { Zap, ArrowUpRight } from 'lucide-react';

export const Services = () => {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'strength', label: 'Weight & Strength' },
    { id: 'crossfit', label: 'CrossFit & HIIT' },
    { id: 'combat', label: 'Kickboxing' },
    { id: 'studio', label: 'Zumba & Aerobics' },
    { id: 'coaching', label: 'Personal Coaching' },
  ];

  const filtered = activeTab === 'all'
    ? GYM_DATA.services
    : GYM_DATA.services.filter((s) => s.category === activeTab);

  return (
    <section id="services" className="py-24 px-6 lg:px-12 max-w-[1320px] mx-auto border-t border-border">
      <Chapter
        index="02"
        kicker="DISCIPLINES"
        title="9 WAYS TO FORGE YOUR PHYSIQUE"
        sub="Comprehensive training regimes crafted to build explosive strength, cardiovascular stamina, agility, and sustainable fat loss."
      />

      {/* FILTER TABS */}
      <div className="flex gap-3 flex-wrap mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveTab(cat.id)}
            className={`font-mono text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-all ${
              activeTab === cat.id
                ? 'bg-accent text-white border border-accent shadow-[0_4px_16px_rgba(255,59,48,0.4)]'
                : 'bg-card text-muted-foreground border border-border hover:text-foreground hover:border-border-medium'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.1}>
            <div className="bg-card border border-border hover:border-accent rounded-lg overflow-hidden flex flex-col h-full group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
              
              {/* PHOTO BOX */}
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <span className="absolute top-3.5 left-3.5 bg-black/75 backdrop-blur-md border border-accent-gold/40 text-accent-gold font-mono text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-sm">
                  {item.badge}
                </span>
              </div>

              {/* CARD BODY */}
              <div className="p-7 flex flex-col flex-grow">
                <h3 className="font-condensed text-3xl text-foreground uppercase tracking-wide mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {item.desc}
                </p>

                {/* PERKS */}
                <div className="space-y-2 pt-4 border-t border-border mb-6">
                  {item.perks.map((p, pIdx) => (
                    <div key={pIdx} className="text-xs text-muted-foreground flex items-center gap-2">
                      <Zap size={12} className="text-accent shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={`https://wa.me/${GYM_DATA.whatsappNumber}?text=Hi%20The%20Fitness%20World%2C%20I%20want%20to%20know%20more%20about%20${encodeURIComponent(item.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface hover:bg-accent border border-border-medium hover:border-accent text-foreground hover:text-white font-mono text-xs font-bold uppercase tracking-wider py-3 rounded-sm text-center transition-all inline-flex items-center justify-center gap-1.5"
                >
                  <span>Inquire on WhatsApp</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

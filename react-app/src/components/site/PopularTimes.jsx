import React, { useState } from 'react';
import { Chapter } from '../common/Chapter';
import { Reveal } from '../common/Reveal';
import { GYM_DATA } from '../../data/content';

export const PopularTimes = () => {
  const [activeDay, setActiveDay] = useState('mon');

  const days = [
    { id: 'mon', label: 'Monday' },
    { id: 'tue', label: 'Tuesday' },
    { id: 'wed', label: 'Wednesday' },
    { id: 'thu', label: 'Thursday' },
    { id: 'fri', label: 'Friday' },
    { id: 'sat', label: 'Saturday' },
    { id: 'sun', label: 'Sunday' },
  ];

  const slots = GYM_DATA.popularTimes[activeDay] || [];

  return (
    <section id="popular-times" className="bg-surface border-t border-border py-24 px-6 lg:px-12">
      <div className="max-w-[1320px] mx-auto">
        <Chapter
          index="06"
          kicker="LIVE STATUS"
          title="POPULAR TIMES &amp; CROWD GUIDE"
          sub="Open 24 Hours, 365 Days a Year. People typically spend 45 min to 1.5 hr here. Check live peak and quiet hours to plan your session."
        />

        {/* DAY SELECTOR */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 mb-8">
          {days.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setActiveDay(d.id)}
              className={`font-mono text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-all whitespace-nowrap ${
                activeDay === d.id
                  ? 'bg-accent-gold text-black border border-accent-gold shadow-[0_2px_12px_rgba(245,158,11,0.3)]'
                  : 'bg-card text-muted-foreground border border-border hover:text-foreground'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* TIME SLOTS */}
        <Reveal>
          <div className="bg-card border border-border rounded-xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {slots.map((s, idx) => {
              const borderColors = {
                peak: 'border-l-accent bg-accent/5',
                moderate: 'border-l-accent-gold bg-accent-gold/5',
                quiet: 'border-l-emerald-500 bg-emerald-500/5',
              };

              return (
                <div
                  key={idx}
                  className={`p-4 rounded border-l-4 ${borderColors[s.type] || 'border-l-border bg-surface'}`}
                >
                  <div className="text-sm font-bold text-foreground mb-1">
                    {s.time}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {s.status}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

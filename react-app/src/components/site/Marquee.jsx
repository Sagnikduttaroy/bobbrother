import React from 'react';

export const Marquee = () => {
  const items = [
    "WEIGHT TRAINING",
    "CROSSFIT ARENA",
    "KICKBOXING",
    "ZUMBA & AEROBICS",
    "CYCLING & SPINNING",
    "HIIT EXERCISE CLASSES",
    "1-ON-1 PERSONAL COACHING",
    "FREE NUTRITION & DIET CHARTS",
    "24/7 OPEN 365 DAYS"
  ];

  return (
    <div className="bg-surface border-y border-border overflow-hidden py-4 flex select-none">
      <div className="flex gap-10 animate-[marquee_28s_linear_infinite] whitespace-nowrap shrink-0">
        {items.map((item, idx) => (
          <div key={idx} className="font-condensed text-2xl tracking-widest text-foreground inline-flex items-center gap-5 uppercase">
            <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent-red)] shrink-0" />
            <span>{item}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-10 animate-[marquee_28s_linear_infinite] whitespace-nowrap shrink-0" aria-hidden="true">
        {items.map((item, idx) => (
          <div key={`dup-${idx}`} className="font-condensed text-2xl tracking-widest text-foreground inline-flex items-center gap-5 uppercase">
            <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent-red)] shrink-0" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

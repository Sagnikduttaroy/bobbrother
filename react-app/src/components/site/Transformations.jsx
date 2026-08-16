import React, { useState, useRef } from 'react';
import { Chapter } from '../common/Chapter';
import { Reveal } from '../common/Reveal';

export const Transformations = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;
    setSliderPos((x / rect.width) * 100);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (isDragging.current) handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches.length) handleMove(e.touches[0].clientX);
  };

  return (
    <section id="transformations" className="bg-surface border-y border-border py-24 px-6 lg:px-12">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        
        {/* LEFT COLUMN: TEXT & METRICS */}
        <Reveal>
          <Chapter
            index="04"
            kicker="MEASURABLE RESULTS"
            title="TRANSFORMATIONS FORGED IN IRON"
          />

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
            Drag the interactive slider to view real transformations from our members in New Town. Combined with certified personal coaching and customized nutrition charts, our members achieve visible body recomposition in 90 days.
          </p>

          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-5 flex justify-between items-center">
              <div>
                <div className="text-sm font-bold text-foreground">Average 90-Day Fat Loss</div>
                <div className="text-xs text-muted-foreground">Calorie deficit &amp; HIIT protocol</div>
              </div>
              <div className="font-display text-3xl text-accent">8–14 KG</div>
            </div>

            <div className="bg-card border border-border rounded-lg p-5 flex justify-between items-center">
              <div>
                <div className="text-sm font-bold text-foreground">Average Muscle Hypertrophy</div>
                <div className="text-xs text-muted-foreground">Progressive overload strength</div>
              </div>
              <div className="font-display text-3xl text-accent-gold">+4.5 KG</div>
            </div>
          </div>
        </Reveal>

        {/* RIGHT COLUMN: INTERACTIVE COMPARISON SLIDER */}
        <Reveal delay={0.2}>
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            className="relative w-full h-[460px] rounded-xl overflow-hidden border border-border-medium shadow-glow-red select-none cursor-ew-resize"
          >
            {/* BEFORE IMAGE */}
            <div
              className="absolute inset-0 bg-cover bg-center flex items-end p-6"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop')`,
              }}
            >
              <span className="font-mono text-xs font-bold uppercase bg-black/85 border border-border-medium text-white px-3.5 py-1.5 rounded-sm">
                BEFORE · DAY 01
              </span>
            </div>

            {/* AFTER IMAGE (CLIPPED) */}
            <div
              className="absolute inset-y-0 left-0 bg-cover bg-center border-r-2 border-accent flex items-end p-6 overflow-hidden"
              style={{
                width: `${sliderPos}%`,
                backgroundImage: `url('https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop')`,
              }}
            >
              <span className="font-mono text-xs font-bold uppercase bg-accent text-white px-3.5 py-1.5 rounded-sm shrink-0">
                AFTER · 90 DAYS // RECOMPOSED
              </span>
            </div>

            {/* DRAG HANDLE */}
            <div
              onMouseDown={handleMouseDown}
              onTouchStart={handleMouseDown}
              onTouchEnd={handleMouseUp}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 bg-accent border-2 border-white rounded-full shadow-[0_0_20px_rgba(255,59,48,0.8)] flex items-center justify-center cursor-ew-resize z-20"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="flex gap-1">
                <span className="w-1 h-3.5 bg-white rounded-full" />
                <span className="w-1 h-3.5 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

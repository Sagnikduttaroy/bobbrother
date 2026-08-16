import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, ArrowDown, Phone, MessageSquare, MapPin, Star } from 'lucide-react';
import { GYM_DATA } from '../../data/content';

export const Hero = ({ onOpenTrial }) => {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.innerWidth < 1024) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotate({
      x: ((y - centerY) / centerY) * -8,
      y: ((x - centerX) / centerX) * 8,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <section className="relative bg-[linear-gradient(180deg,rgba(10,10,10,0.85)_0%,rgba(10,10,10,0.98)_100%),url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center border-b border-border py-10 sm:py-16 lg:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-14 items-center text-center lg:text-left relative z-10">
        
        {/* LEFT COLUMN: HERO CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center lg:items-start max-w-2xl mx-auto lg:mx-0 w-full"
        >
          <div className="flex items-center justify-center lg:justify-start gap-1.5 flex-wrap mb-3.5 w-full">
            <span className="font-mono text-[9px] sm:text-[10px] tracking-wider uppercase bg-accent/15 border border-accent/40 text-accent px-2.5 py-0.5 rounded-sm font-bold flex items-center gap-1">
              <Zap size={11} /> 24/7/365 ARENA
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] tracking-wider uppercase bg-accent-gold/15 border border-accent-gold/40 text-accent-gold px-2.5 py-0.5 rounded-sm font-bold flex items-center gap-1">
              <Star size={11} className="fill-accent-gold" /> 4.9★ GOOGLE (99+ REVIEWS)
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] tracking-wider uppercase text-muted-foreground border border-white/20 px-2.5 py-0.5 rounded-sm font-bold hidden sm:inline-flex items-center gap-1">
              <MapPin size={11} /> LOHAR PUL, NEW TOWN
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-[1.05] mb-3.5 drop-shadow-2xl break-words w-full">
            FORGE YOUR <span className="text-accent">STRONGEST SELF</span> IN <span className="text-stroke text-white/90">NEW TOWN</span>.
          </h1>

          <p className="text-gray-300 text-xs sm:text-sm lg:text-base leading-relaxed mb-6 max-w-xl">
            Newtown's highest-rated fitness destination. Imported biomechanical machinery, certified coaches, functional CrossFit arena, Kickboxing, Zumba &amp; 100% free customized nutrition charts.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 w-full max-w-sm sm:max-w-none mb-7">
            <button
              type="button"
              onClick={onOpenTrial}
              className="bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider px-6 sm:px-7 py-3.5 rounded-sm shadow-[0_6px_20px_rgba(255,59,48,0.4)] transition-all transform hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <span>Claim 1-Day Free Pass</span>
              <Zap size={13} className="fill-white" />
            </button>

            <a
              href="#pricing"
              className="bg-black/50 backdrop-blur-md hover:bg-white/10 text-white border border-border-medium hover:border-white text-xs sm:text-sm font-bold uppercase tracking-wider px-5 sm:px-6 py-3.5 rounded-sm transition-all inline-flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <span>View Memberships</span>
              <ArrowDown size={13} />
            </a>

            <a
              href={GYM_DATA.phoneHref}
              className="bg-black/50 backdrop-blur-md hover:bg-accent-gold/10 text-accent-gold border border-accent-gold/40 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider px-5 py-3.5 rounded-sm transition-all inline-flex items-center justify-center gap-1.5 w-full sm:w-auto"
            >
              <Phone size={13} />
              <span>097759 95300</span>
            </a>
          </div>

          {/* STATS STRIP */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-5 border-t border-white/15 w-full">
            {GYM_DATA.heroStats.map((st) => (
              <div key={st.label} className="bg-white/[0.03] border border-border rounded p-2 sm:p-3 flex flex-col items-center justify-center">
                <div className="font-condensed text-xl sm:text-3xl text-white leading-none">
                  {st.value}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-gray-400 mt-1 text-center">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN: 3D LIVE STATUS CARD */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
            transition: 'transform 0.15s ease-out',
          }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative bg-gradient-to-b from-[#181818]/95 to-[#0d0d0d]/98 border border-border-medium rounded-lg p-5 sm:p-7 shadow-glow-red backdrop-blur-xl text-left"
        >
          {/* CORNER BRACKETS */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent pointer-events-none -mt-px -ml-px" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent pointer-events-none -mb-px -mr-px" />

          {/* CARD HEADER */}
          <div className="flex justify-between items-center pb-3 mb-3.5 border-b border-border">
            <div>
              <div className="font-condensed text-lg sm:text-xl text-white uppercase tracking-wide">
                THE FITNESS WORLD ARENA
              </div>
              <div className="font-mono text-[9.5px] text-muted-foreground mt-0.5">
                CN129, THAKDARI RD · ACTION AREA I
              </div>
            </div>
            <div className="inline-flex items-center gap-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/35 px-2 py-0.5 rounded-full font-mono text-[9px] font-extrabold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              OPEN NOW
            </div>
          </div>

          {/* FEATURES GRID */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-white/[0.03] border border-border rounded p-2.5 hover:border-accent transition-all">
              <div className="font-mono text-xs font-extrabold text-accent mb-0.5">[01]</div>
              <div className="text-xs font-bold text-white leading-tight">Heavy Iron Arena</div>
              <div className="text-[9.5px] text-gray-400">Biomechanical rigs</div>
            </div>

            <div className="bg-white/[0.03] border border-border rounded p-2.5 hover:border-accent transition-all">
              <div className="font-mono text-xs font-extrabold text-accent-gold mb-0.5">[02]</div>
              <div className="text-xs font-bold text-white leading-tight">CrossFit &amp; Combat</div>
              <div className="text-[9.5px] text-gray-400">Conditioning</div>
            </div>

            <div className="bg-white/[0.03] border border-border rounded p-2.5 hover:border-accent transition-all">
              <div className="font-mono text-xs font-extrabold text-accent mb-0.5">[03]</div>
              <div className="text-xs font-bold text-white leading-tight">Zumba &amp; Studio</div>
              <div className="text-[9.5px] text-gray-400">High-energy batches</div>
            </div>

            <div className="bg-white/[0.03] border border-border rounded p-2.5 hover:border-accent transition-all">
              <div className="font-mono text-xs font-extrabold text-accent-gold mb-0.5">[04]</div>
              <div className="text-xs font-bold text-white leading-tight">Free Custom Diet</div>
              <div className="text-[9.5px] text-gray-400">Tailored macro plan</div>
            </div>
          </div>

          {/* CARD FOOTER */}
          <div className="bg-accent/10 border border-dashed border-accent/40 rounded p-2.5 flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-white">Ready to Start?</div>
              <div className="text-[9.5px] text-accent font-mono">Instant WhatsApp reply</div>
            </div>
            <a
              href={`https://wa.me/${GYM_DATA.whatsappNumber}?text=Hi%20The%20Fitness%20World%2C%20I%20want%20to%20inquire%20about%20gym%20membership.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-hover text-white text-[10.5px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-sm inline-flex items-center gap-1 transition-all"
            >
              <MessageSquare size={11} />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

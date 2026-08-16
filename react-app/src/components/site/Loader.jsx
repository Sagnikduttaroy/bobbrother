import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("INITIALIZING");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const totalDuration = 3600; // 3.6s
    const startTime = performance.now();

    const frame = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min(Math.floor((elapsed / totalDuration) * 100), 100);

      if (pct < 25) setStatus("INITIALIZING ARENA");
      else if (pct < 55) setStatus("CALIBRATING 24/7 HEAVY IRON MATRIX");
      else if (pct < 85) setStatus("LOADING COACH & NUTRITION ENGINES");
      else if (pct < 100) setStatus("FORGING STRENGTH ENVIRONMENT");
      else setStatus("SYSTEM READY");

      setProgress(pct);

      if (pct < 100) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(() => {
          setIsDone(true);
          setTimeout(onComplete, 400);
        }, 300);
      }
    };

    const animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 bg-[#060606] z-[10000] flex flex-col items-center justify-center p-6 select-none"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white uppercase leading-none mb-2"
            >
              THE FITNESS<span className="text-accent drop-shadow-[0_0_35px_rgba(255,59,48,0.8)]">WORLD</span>
            </motion.div>

            <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-accent-gold font-bold mb-8">
              LOHAR PUL · NEW TOWN, KOLKATA
            </div>

            <div className="font-mono text-xs text-foreground tracking-widest font-bold mb-4">
              {status} // {String(progress).padStart(2, '0')}%
            </div>

            <div className="w-[320px] max-w-[85vw] h-1 bg-white/10 rounded-full overflow-hidden mx-auto">
              <motion.div
                className="h-full bg-gradient-to-r from-accent to-accent-gold shadow-[0_0_16px_var(--accent-red)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import React from 'react';
import { motion } from 'framer-motion';

export const Chapter = ({ index, kicker, title, sub, center = false }) => {
  return (
    <div className={`mb-8 sm:mb-10 ${center ? 'text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.4 }}
        className={`flex items-center gap-2 font-mono text-[10px] sm:text-xs text-accent uppercase tracking-widest font-bold mb-2 ${center ? 'justify-center' : ''}`}
      >
        <span className="bg-accent/15 border border-accent/40 px-1.5 py-0.5 rounded-sm">
          [ {index} ]
        </span>
        <span>// {kicker}</span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-foreground leading-[1.08] mb-2.5 break-words"
      >
        {title}
      </motion.h2>

      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className={`text-muted-foreground text-xs sm:text-sm max-w-2xl leading-relaxed ${center ? 'mx-auto' : ''}`}
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
};

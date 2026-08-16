import React, { useState } from 'react';
import { Chapter } from '../common/Chapter';
import { Reveal } from '../common/Reveal';
import { GYM_DATA } from '../../data/content';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const Gallery = () => {
  const [activeImg, setActiveImg] = useState(null);

  return (
    <section id="gallery" className="py-24 px-6 lg:px-12 max-w-[1320px] mx-auto border-t border-border">
      <Chapter
        index="03"
        kicker="THE ARENA"
        title="INSIDE THE 24/7 NEWTOWN FACILITY"
        sub="Explore our training floor, Olympic platforms, cardio studio, and locker amenities. Click any photo to preview in high resolution."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {GYM_DATA.gallery.map((item, idx) => (
          <Reveal key={item.title} delay={idx * 0.1}>
            <div
              onClick={() => setActiveImg(item.image)}
              className="relative h-72 rounded-lg overflow-hidden border border-border group cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex items-end p-5 transition-opacity">
                <div className="font-condensed text-xl text-white uppercase tracking-wide">
                  {item.title}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImg(null)}
            className="fixed inset-0 bg-black/95 z-[11000] flex items-center justify-center p-6 cursor-pointer"
          >
            <button
              onClick={() => setActiveImg(null)}
              className="absolute top-6 right-6 text-white hover:text-accent transition-colors"
              aria-label="Close Lightbox"
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={activeImg}
              alt="Enlarged Facility Preview"
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

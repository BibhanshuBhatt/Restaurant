import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { GALLERY } from '../../data/content';

const spanClasses: Record<string, string> = {
  tall: 'row-span-2',
  wide: 'sm:col-span-2',
  normal: '',
};

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const prev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + GALLERY.length) % GALLERY.length));
  const next = () => setActiveIndex((i) => (i === null ? null : (i + 1) % GALLERY.length));

  return (
    <section id="gallery" className="relative py-28 lg:py-36 bg-bone dark:bg-ink overflow-hidden">
      <div className="container-px">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow">In The Room</span>
          <h2 className="section-heading mt-4">A glimpse inside Ember &amp; Ash</h2>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] gap-4">
          {GALLERY.map((img, i) => (
            <Reveal
              key={img.id}
              delay={(i % 4) * 0.08}
              className={`${spanClasses[img.span]} h-full`}
            >
              <button
                onClick={() => setActiveIndex(i)}
                className="group relative w-full h-full rounded-xl overflow-hidden block"
                aria-label={`View ${img.alt}`}
              >
                <motion.img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-400 flex items-center justify-center">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-10 h-10 rounded-full bg-bonewhite/90 flex items-center justify-center text-ink"
                  >
                    <Expand size={16} />
                  </motion.span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-ink/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={close}
          >
            <button
              onClick={close}
              aria-label="Close preview"
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-bonewhite/10 flex items-center justify-center text-bonewhite hover:bg-ember-500 transition-colors"
            >
              <X size={18} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-bonewhite/10 flex items-center justify-center text-bonewhite hover:bg-brass-400 hover:text-ink transition-colors"
            >
              <ChevronLeft size={20} />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl max-h-[80vh] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY[activeIndex].src}
                alt={GALLERY[activeIndex].alt}
                className="w-full h-full object-contain max-h-[80vh]"
              />
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-bonewhite/10 flex items-center justify-center text-bonewhite hover:bg-brass-400 hover:text-ink transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

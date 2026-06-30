import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { TESTIMONIALS } from '../../data/content';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((newIndex: number, dir: number) => {
    setDirection(dir);
    setIndex((newIndex + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      goTo(index + 1, 1);
    }, 5500);
    return () => clearInterval(id);
  }, [index, paused, goTo]);

  const current = TESTIMONIALS[index];

  return (
    <section
      id="testimonials"
      className="relative py-28 lg:py-36 bg-bone-raised dark:bg-ink-panel overflow-hidden"
    >
      <div className="container-px">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow">Guest Words</span>
          <h2 className="section-heading mt-4">What the room is saying</h2>
        </Reveal>

        <div
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[340px] sm:min-h-[300px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="panel-glass rounded-3xl p-10 sm:p-14 shadow-soft-xl text-center"
              >
                <Quote className="mx-auto text-brass-400/40" size={36} strokeWidth={1.4} />

                <p className="font-display text-xl sm:text-2xl text-ink dark:text-bonewhite leading-relaxed mt-6 text-balance">
                  &ldquo;{current.review}&rdquo;
                </p>

                <div className="flex items-center justify-center gap-1 mt-6">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-brass-400 text-brass-400" />
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3 mt-7">
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brass-400/30"
                  />
                  <div className="text-left">
                    <p className="font-display text-base text-ink dark:text-bonewhite">
                      {current.name}
                    </p>
                    <p className="font-mono text-[10px] tracking-widest2 uppercase text-ink/45 dark:text-bonewhite/40">
                      {current.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={() => goTo(index - 1, -1)}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-ink/15 dark:border-bonewhite/15 flex items-center justify-center text-ink/60 dark:text-bonewhite/60 hover:border-brass-400 hover:text-brass-500 dark:hover:text-brass-300 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => goTo(i, i > index ? 1 : -1)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="relative p-1.5"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      i === index
                        ? 'w-6 h-1.5 bg-ember-500'
                        : 'w-1.5 h-1.5 bg-ink/20 dark:bg-bonewhite/20'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={() => goTo(index + 1, 1)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-ink/15 dark:border-bonewhite/15 flex items-center justify-center text-ink/60 dark:text-bonewhite/60 hover:border-brass-400 hover:text-brass-500 dark:hover:text-brass-300 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

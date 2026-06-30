import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Plus } from 'lucide-react';
import Reveal from '../ui/Reveal';
import RippleButton from '../ui/RippleButton';
import { DISHES, CATEGORIES } from '../../data/content';
import type { DishCategory } from '../../types';

export default function FeaturedDishes() {
  const [activeCategory, setActiveCategory] = useState<DishCategory | 'All'>('All');

  const filteredDishes = useMemo(() => {
    if (activeCategory === 'All') return DISHES.slice(0, 8);
    return DISHES.filter((d) => d.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu" className="relative py-28 lg:py-36 bg-bone dark:bg-ink overflow-hidden">
      <div className="container-px">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow">The Tasting Menu</span>
          <h2 className="section-heading mt-4">Dishes worth the journey</h2>
          <p className="mt-5 text-ink/60 dark:text-bonewhite/55 leading-relaxed">
            Seven courses, each finished over live oak and applewood embers —
            sourced daily, plated with restraint.
          </p>
        </Reveal>

        {/* Category Filters */}
        <Reveal delay={0.1} className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {(['All', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-5 py-2.5 font-mono text-[11px] tracking-widest2 uppercase rounded-full border transition-all duration-300 ${
                activeCategory === cat
                  ? 'border-ember-500 text-bonewhite bg-ember-500 shadow-ember-glow'
                  : 'border-ink/15 dark:border-bonewhite/15 text-ink/60 dark:text-bonewhite/60 hover:border-brass-400 hover:text-brass-500 dark:hover:text-brass-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Dish Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish, i) => (
              <motion.div
                key={dish.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-bone-panel dark:bg-ink-panel border border-bone-border dark:border-ink-border rounded-2xl overflow-hidden hover:shadow-soft-xl transition-shadow duration-500"
                whileHover={{ y: -6 }}
              >
                {/* Course tag */}
                <div className="absolute top-4 left-4 z-10 font-mono text-[10px] tracking-widest2 text-bonewhite/90 bg-ink/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-bonewhite/10">
                  {dish.course}
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 z-10 flex items-center gap-1 font-mono text-[10px] text-bonewhite/90 bg-ink/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-bonewhite/10">
                  <Star size={10} className="fill-brass-300 text-brass-300" />
                  {dish.rating.toFixed(1)}
                </div>

                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <motion.img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.12 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="font-mono text-[10px] tracking-widest2 uppercase text-brass-500 dark:text-brass-400">
                    {dish.category}
                  </span>
                  <h3 className="font-display text-xl text-ink dark:text-bonewhite mt-2 leading-tight">
                    {dish.name}
                  </h3>
                  <p className="text-sm text-ink/55 dark:text-bonewhite/50 mt-2.5 leading-relaxed line-clamp-2">
                    {dish.description}
                  </p>

                  <div className="mt-5 pt-5 border-t border-bone-border dark:border-ink-border flex items-center justify-between">
                    <span className="font-display text-2xl text-ink dark:text-bonewhite">
                      ${dish.price}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest2 uppercase text-ember-500 dark:text-ember-400 group/btn"
                    >
                      Order Now
                      <span className="w-6 h-6 rounded-full border border-ember-500/40 dark:border-ember-400/40 flex items-center justify-center group-hover/btn:bg-ember-500 group-hover/btn:text-bonewhite group-hover/btn:border-ember-500 transition-colors">
                        <Plus size={11} />
                      </span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.2} className="text-center mt-16">
          <RippleButton variant="outline">View Full Menu</RippleButton>
        </Reveal>
      </div>
    </section>
  );
}

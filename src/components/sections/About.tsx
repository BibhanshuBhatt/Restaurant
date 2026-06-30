import { motion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import AnimatedCounter from '../ui/AnimatedCounter';

const STATS = [
  { value: 14, suffix: '+', label: 'Years of Experience' },
  { value: 32000, suffix: '+', label: 'Happy Guests' },
  { value: 180, suffix: '+', label: 'Dishes Served' },
  { value: 12, suffix: '', label: 'Professional Chefs' },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 lg:py-36 bg-bone dark:bg-ink overflow-hidden">
      <div className="container-px grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image side */}
        <Reveal direction="left" className="relative">
          <div className="relative">
            <motion.div
              className="absolute -inset-4 border border-brass-400/30 rounded-3xl hidden sm:block"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
            />
            <div className="relative rounded-3xl overflow-hidden h-[520px] shadow-soft-xl">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
                alt="Chef preparing a dish over open flame"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30, x: -20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="absolute -bottom-8 -left-6 sm:-left-10 panel-glass rounded-2xl p-5 shadow-soft-xl w-44"
            >
              <span className="font-display text-3xl text-ember-500 dark:text-ember-400">
                Est.
              </span>
              <p className="font-mono text-xs tracking-widest2 text-ink dark:text-bonewhite mt-1">
                2011
              </p>
              <p className="text-[11px] text-ink/55 dark:text-bonewhite/50 mt-1.5 leading-snug">
                Open flame cooking, every night since.
              </p>
            </motion.div>
          </div>
        </Reveal>

        {/* Content side */}
        <div>
          <Reveal direction="right">
            <span className="eyebrow">Our Story</span>
            <h2 className="section-heading mt-4">
              Fourteen years of cooking with fire and patience
            </h2>
            <p className="mt-6 text-ink/60 dark:text-bonewhite/55 leading-relaxed text-balance">
              Ember &amp; Ash began in 2011 as a single charcoal grill on a
              Tribeca rooftop. What started as Chef Julien Marchetti&rsquo;s
              experiment in live-fire cooking has grown into a twenty-eight
              seat dining room devoted entirely to the craft — every dish
              touched by smoke, every plate built around what the harvest
              gave us that morning.
            </p>
            <p className="mt-4 text-ink/60 dark:text-bonewhite/55 leading-relaxed text-balance">
              We don&rsquo;t chase trends. We chase the right temperature, the
              right cut of wood, and the right amount of restraint.
            </p>
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-8 mt-12 pt-10 border-t border-bone-border dark:border-ink-border">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-4xl sm:text-5xl text-ink dark:text-bonewhite">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 font-mono text-[10px] tracking-widest2 uppercase text-ink/50 dark:text-bonewhite/45">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

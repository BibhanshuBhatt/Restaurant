import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { DINING_EXPERIENCES } from '../../data/content';

export default function DiningExperience() {
  return (
    <section className="relative py-28 lg:py-36 bg-bone dark:bg-ink overflow-hidden">
      <div className="container-px">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow">Choose Your Room</span>
          <h2 className="section-heading mt-4">Every table tells a different story</h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {DINING_EXPERIENCES.map((exp, i) => (
            <Reveal key={exp.id} delay={i * 0.08} className={i === 0 ? 'lg:col-span-2' : ''}>
              <motion.div
                className="group relative rounded-2xl overflow-hidden h-80 lg:h-96"
                whileHover="hover"
              >
                <motion.img
                  src={exp.image}
                  alt={exp.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  variants={{ hover: { scale: 1.1 } }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-90" />

                <motion.div
                  className="absolute inset-0 border-2 border-brass-400/0 rounded-2xl"
                  variants={{ hover: { borderColor: 'rgba(201,162,75,0.5)' } }}
                  transition={{ duration: 0.4 }}
                />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-1.5 text-brass-300 mb-2.5">
                    <Users size={12} />
                    <span className="font-mono text-[10px] tracking-widest2 uppercase">
                      {exp.capacity}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-bonewhite leading-tight">
                    {exp.title}
                  </h3>
                  <motion.p
                    className="text-sm text-bonewhite/70 mt-2 leading-relaxed overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    variants={{ hover: { height: 'auto', opacity: 1 } }}
                    transition={{ duration: 0.4 }}
                  >
                    {exp.description}
                  </motion.p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

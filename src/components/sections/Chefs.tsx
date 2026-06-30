import { motion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import { CHEFS } from '../../data/content';
import { InstagramIcon, TwitterIcon, LinkedinIcon } from '../ui/SocialIcons';

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  twitter: TwitterIcon,
  linkedin: LinkedinIcon,
};

export default function Chefs() {
  return (
    <section id="chefs" className="relative py-28 lg:py-36 bg-bone-raised dark:bg-ink-panel overflow-hidden">
      <div className="container-px">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow">The Brigade</span>
          <h2 className="section-heading mt-4">Meet the chefs behind the fire</h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CHEFS.map((chef, i) => (
            <Reveal key={chef.id} delay={i * 0.1}>
              <motion.div className="group text-center" whileHover="hover">
                <div className="relative w-44 h-44 mx-auto mb-6">
                  <motion.div
                    className="absolute -inset-2 rounded-full border border-brass-400/30"
                    variants={{ hover: { rotate: 180, scale: 1.05 } }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-bone-panel dark:border-ink-raised shadow-soft-xl">
                    <motion.img
                      src={chef.image}
                      alt={chef.name}
                      className="w-full h-full object-cover"
                      variants={{ hover: { scale: 1.12 } }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>

                  {/* Social icons overlay */}
                  <motion.div
                    className="absolute inset-0 flex items-end justify-center pb-3 gap-2"
                    initial={{ opacity: 0 }}
                    variants={{ hover: { opacity: 1 } }}
                    transition={{ duration: 0.3 }}
                  >
                    {Object.entries(chef.social).map(([key, url]) => {
                      const Icon = SOCIAL_ICONS[key as keyof typeof SOCIAL_ICONS];
                      return (
                        <motion.a
                          key={key}
                          href={url}
                          aria-label={`${chef.name} on ${key}`}
                          initial={{ y: 10, opacity: 0 }}
                          variants={{ hover: { y: 0, opacity: 1 } }}
                          whileHover={{ scale: 1.15 }}
                          className="w-8 h-8 rounded-full bg-ink/80 backdrop-blur-sm flex items-center justify-center text-bonewhite hover:bg-ember-500 transition-colors"
                        >
                          <Icon size={13} />
                        </motion.a>
                      );
                    })}
                  </motion.div>
                </div>

                <h3 className="font-display text-xl text-ink dark:text-bonewhite">{chef.name}</h3>
                <p className="font-mono text-[10px] tracking-widest2 uppercase text-ember-500 dark:text-ember-400 mt-1.5">
                  {chef.position}
                </p>
                <p className="text-xs text-ink/45 dark:text-bonewhite/40 mt-1">
                  {chef.experience} experience
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

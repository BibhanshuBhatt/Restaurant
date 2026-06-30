import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, BookOpen } from 'lucide-react';
import { useRef } from 'react';
import EmberField from '../ui/EmberField';
import RippleButton from '../ui/RippleButton';
import { useMouseParallax } from '../../hooks/useInteractions';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const mouse = useMouseParallax(14);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-ink"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/60" />
      </motion.div>

      {/* Ember particle field */}
      <EmberField density={50} className="z-[1]" />

      {/* Decorative rotating ring */}
      <motion.div
        className="absolute -top-24 -right-24 w-[420px] h-[420px] border border-brass-400/15 rounded-full hidden md:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        style={{ x: mouse.x, y: mouse.y }}
      />
      <motion.div
        className="absolute -top-16 -right-16 w-[340px] h-[340px] border border-ember-400/10 rounded-full hidden md:block"
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      />

      {/* Floating food images */}
      <motion.div
        className="hidden lg:block absolute left-[6%] top-[24%] w-36 h-36 rounded-full overflow-hidden border-2 border-brass-400/30 shadow-brass-glow"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: mouse.x * -1.2, y: mouse.y * -1.2 }}
      >
        <img
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=300&q=80"
          alt="Signature pizza"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div
        className="hidden lg:block absolute right-[8%] top-[18%] w-28 h-28 rounded-full overflow-hidden border-2 border-ember-400/30 shadow-ember-glow"
        animate={{ y: [0, 18, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <img
          src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=300&q=80"
          alt="Signature pasta"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div
        className="hidden lg:block absolute right-[14%] bottom-[20%] w-32 h-32 rounded-full overflow-hidden border-2 border-brass-400/30 shadow-brass-glow"
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{ x: mouse.x * 1.4 }}
      >
        <img
          src="https://images.unsplash.com/photo-1567171466295-4afa63d45416?auto=format&fit=crop&w=300&q=80"
          alt="Signature dessert"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 container-px text-center max-w-4xl mx-auto pt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-3 mb-7"
        >
          <span className="h-px w-10 bg-brass-400/50" />
          <span className="eyebrow text-brass-300">Tribeca, New York</span>
          <span className="h-px w-10 bg-brass-400/50" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-medium text-bonewhite text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.98] text-balance"
        >
          Dining, lit by
          <br />
          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brass-300 via-ember-300 to-ember-400">
            open flame
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-8 text-bonewhite/65 text-base sm:text-lg max-w-xl mx-auto leading-relaxed text-balance"
        >
          A twenty-eight seat tasting house built around live fire, foraged
          ingredients, and a menu that changes with the embers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <RippleButton size="lg" icon={<ArrowRight size={16} />} onClick={() => scrollTo('#menu')}>
            Explore Menu
          </RippleButton>
          <RippleButton
            size="lg"
            variant="outline"
            icon={<BookOpen size={16} />}
            onClick={() => scrollTo('#reservations')}
            className="text-bonewhite border-bonewhite/25 hover:border-brass-400 hover:text-brass-300"
          >
            Reserve Table
          </RippleButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-bonewhite/50 hover:text-brass-300 transition-colors"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[10px] tracking-widest2 uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  );
}

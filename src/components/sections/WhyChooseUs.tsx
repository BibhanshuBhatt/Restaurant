import { Flame, Award, Sparkles, Clock, Leaf, Music } from 'lucide-react';
import Reveal from '../ui/Reveal';
import { StaggerContainer, StaggerItem } from '../ui/Stagger';
import { WHY_CHOOSE_US } from '../../data/content';

const ICONS = [Flame, Award, Sparkles, Clock, Leaf, Music];

export default function WhyChooseUs() {
  return (
    <section className="relative py-28 lg:py-36 bg-bone-raised dark:bg-ink-panel overflow-hidden">
      <div className="container-px">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow">What Sets Us Apart</span>
          <h2 className="section-heading mt-4">Why guests return</h2>
        </Reveal>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <StaggerItem key={item.id}>
                <div className="group relative h-full p-8 bg-bone-panel dark:bg-ink-raised border border-bone-border dark:border-ink-border rounded-2xl overflow-hidden transition-all duration-500 hover:border-brass-400/50 hover:-translate-y-1.5">
                  {/* Glow on hover */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-ember-500/0 group-hover:bg-ember-500/10 rounded-full blur-2xl transition-all duration-700" />

                  <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-brass-400/15 to-ember-500/15 flex items-center justify-center text-ember-500 dark:text-ember-400 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <h3 className="relative font-display text-xl text-ink dark:text-bonewhite mt-6">
                    {item.title}
                  </h3>
                  <p className="relative text-sm text-ink/55 dark:text-bonewhite/50 mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

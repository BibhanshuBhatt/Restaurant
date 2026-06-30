import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import Reveal from '../ui/Reveal';
import RippleButton from '../ui/RippleButton';
import { RESTAURANT } from '../../data/content';

export default function Location() {
  return (
    <section className="relative py-28 lg:py-36 bg-bone dark:bg-ink overflow-hidden">
      <div className="container-px grid lg:grid-cols-2 gap-12 items-stretch">
        {/* Map placeholder */}
        <Reveal direction="left" className="h-full">
          <div className="relative h-full min-h-[420px] rounded-3xl overflow-hidden border border-bone-border dark:border-ink-border">
            <div
              className="absolute inset-0 bg-cover bg-center grayscale-[40%] dark:grayscale-[60%] dark:brightness-[0.4] dark:contrast-125"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />

            {/* Pin marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <span className="absolute inset-0 rounded-full bg-ember-500/40 animate-ping" />
                <span className="relative flex items-center justify-center w-12 h-12 rounded-full bg-ember-500 text-bonewhite shadow-ember-glow">
                  <MapPin size={20} />
                </span>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 panel-glass rounded-xl p-4 flex items-center justify-between">
              <p className="text-sm text-ink dark:text-bonewhite">{RESTAURANT.address}</p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(RESTAURANT.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 ml-4"
              >
                <RippleButton size="sm" icon={<Navigation size={13} />}>
                  Directions
                </RippleButton>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Info side */}
        <Reveal direction="right" delay={0.1}>
          <span className="eyebrow">Find Us</span>
          <h2 className="section-heading mt-4">Visit the dining room</h2>

          <div className="mt-10 space-y-6">
            <div className="flex gap-4">
              <div className="shrink-0 w-11 h-11 rounded-full bg-gradient-to-br from-brass-400/15 to-ember-500/15 flex items-center justify-center text-ember-500 dark:text-ember-400">
                <MapPin size={17} />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-widest2 uppercase text-ink/45 dark:text-bonewhite/40">
                  Address
                </p>
                <p className="text-ink dark:text-bonewhite mt-1">{RESTAURANT.address}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="shrink-0 w-11 h-11 rounded-full bg-gradient-to-br from-brass-400/15 to-ember-500/15 flex items-center justify-center text-ember-500 dark:text-ember-400">
                <Phone size={17} />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-widest2 uppercase text-ink/45 dark:text-bonewhite/40">
                  Phone
                </p>
                <p className="text-ink dark:text-bonewhite mt-1">{RESTAURANT.phone}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="shrink-0 w-11 h-11 rounded-full bg-gradient-to-br from-brass-400/15 to-ember-500/15 flex items-center justify-center text-ember-500 dark:text-ember-400">
                <Mail size={17} />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-widest2 uppercase text-ink/45 dark:text-bonewhite/40">
                  Email
                </p>
                <p className="text-ink dark:text-bonewhite mt-1">{RESTAURANT.email}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="shrink-0 w-11 h-11 rounded-full bg-gradient-to-br from-brass-400/15 to-ember-500/15 flex items-center justify-center text-ember-500 dark:text-ember-400">
                <Clock size={17} />
              </div>
              <div className="flex-1">
                <p className="font-mono text-[10px] tracking-widest2 uppercase text-ink/45 dark:text-bonewhite/40 mb-2">
                  Opening Hours
                </p>
                <div className="space-y-1.5">
                  {RESTAURANT.hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm gap-4">
                      <span className="text-ink/60 dark:text-bonewhite/50">{h.day}</span>
                      <span className="text-ink dark:text-bonewhite font-feature-tabular">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

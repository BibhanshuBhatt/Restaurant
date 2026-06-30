import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Flame, ArrowRight } from 'lucide-react';
import { RESTAURANT, GALLERY } from '../../data/content';
import { InstagramIcon, FacebookIcon, TwitterIcon, YoutubeIcon } from '../ui/SocialIcons';

const QUICK_LINKS = ['Home', 'About', 'Menu', 'Chefs', 'Gallery', 'Reservations', 'Contact'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollTo = (label: string) => {
    document.querySelector(`#${label.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-ink pt-24 pb-10 overflow-hidden">
      <div className="container-px">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-bonewhite/10">
          {/* Logo & blurb */}
          <div>
            <div className="flex items-center gap-2.5">
              <Flame size={20} className="text-ember-500" strokeWidth={1.75} />
              <span className="font-display text-lg text-bonewhite">
                Ember <span className="italic text-brass-300">&amp;</span> Ash
              </span>
            </div>
            <p className="mt-5 text-sm text-bonewhite/45 leading-relaxed max-w-[240px]">
              A twenty-eight seat tasting house in Tribeca, built around live
              fire and quiet restraint.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[InstagramIcon, FacebookIcon, TwitterIcon, YoutubeIcon].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3 }}
                  className="w-9 h-9 rounded-full border border-bonewhite/15 flex items-center justify-center text-bonewhite/50 hover:text-ember-400 hover:border-ember-400/40 transition-colors"
                >
                  <Icon size={14} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-[10px] tracking-widest2 uppercase text-brass-300 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-sm text-bonewhite/55 hover:text-bonewhite transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-mono text-[10px] tracking-widest2 uppercase text-brass-300 mb-5">
              Opening Hours
            </h4>
            <ul className="space-y-2.5">
              {RESTAURANT.hours.map((h) => (
                <li key={h.day} className="text-sm text-bonewhite/55">
                  <span className="block text-bonewhite/40 text-xs">{h.day}</span>
                  {h.time}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-mono text-[10px] tracking-widest2 uppercase text-brass-300 mb-5">
              Newsletter
            </h4>
            <p className="text-sm text-bonewhite/45 mb-4 leading-relaxed">
              Seasonal menus and rare table releases, sent monthly.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full bg-bonewhite/5 border border-bonewhite/15 rounded-full pl-4 pr-11 py-3 text-sm text-bonewhite placeholder-bonewhite/35 focus:outline-none focus:border-ember-400 transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-ember-500 hover:bg-ember-400 flex items-center justify-center text-bonewhite transition-colors"
              >
                <ArrowRight size={13} />
              </button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-brass-300 mt-2"
              >
                You&rsquo;re on the list.
              </motion.p>
            )}

            {/* Instagram preview */}
            <h4 className="font-mono text-[10px] tracking-widest2 uppercase text-brass-300 mt-8 mb-4">
              @emberandash
            </h4>
            <div className="grid grid-cols-4 gap-1.5">
              {GALLERY.slice(0, 4).map((img) => (
                <a
                  key={img.id}
                  href="#"
                  className="aspect-square rounded-md overflow-hidden block group"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-bonewhite/35">
            &copy; {new Date().getFullYear()} Ember &amp; Ash. All rights reserved.
          </p>
          <p className="text-xs text-bonewhite/35">
            Crafted with fire, patience, and a great deal of butter.
          </p>
        </div>
      </div>
    </footer>
  );
}

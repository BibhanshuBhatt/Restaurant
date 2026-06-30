import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import Reveal from '../ui/Reveal';
import RippleButton from '../ui/RippleButton';
import { RESTAURANT } from '../../data/content';
import { InstagramIcon, FacebookIcon, TwitterIcon, YoutubeIcon } from '../ui/SocialIcons';

const SOCIALS = [
  { icon: InstagramIcon, href: RESTAURANT.social.instagram, label: 'Instagram' },
  { icon: FacebookIcon, href: RESTAURANT.social.facebook, label: 'Facebook' },
  { icon: TwitterIcon, href: RESTAURANT.social.twitter, label: 'Twitter' },
  { icon: YoutubeIcon, href: RESTAURANT.social.youtube, label: 'Youtube' },
];

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 bg-bone-raised dark:bg-ink-panel overflow-hidden">
      <div className="container-px grid lg:grid-cols-2 gap-16 items-start">
        <Reveal direction="left">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="section-heading mt-4">Questions, events, or private parties</h2>
          <p className="mt-6 text-ink/60 dark:text-bonewhite/55 leading-relaxed max-w-md">
            For press, private events, or anything beyond a standard
            reservation, send us a note and a member of our team will respond
            within one business day.
          </p>

          <div className="mt-10 flex items-center gap-4">
            {SOCIALS.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-full border border-ink/15 dark:border-bonewhite/15 flex items-center justify-center text-ink/60 dark:text-bonewhite/60 hover:border-ember-500 hover:text-ember-500 dark:hover:text-ember-400 transition-colors"
              >
                <s.icon size={16} />
              </motion.a>
            ))}
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1}>
          <div className="bg-bone-panel dark:bg-ink-raised border border-bone-border dark:border-ink-border rounded-3xl p-8 sm:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-14 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-ember-500 text-bonewhite flex items-center justify-center mx-auto mb-5">
                    <Check size={24} />
                  </div>
                  <h3 className="font-display text-xl text-ink dark:text-bonewhite">
                    Message sent
                  </h3>
                  <p className="text-sm text-ink/55 dark:text-bonewhite/50 mt-2">
                    We&rsquo;ll be in touch shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-mono text-[10px] tracking-widest2 uppercase text-ink/50 dark:text-bonewhite/45">
                        Name
                      </label>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        type="text"
                        className="w-full mt-2 bg-transparent border-b border-ink/15 dark:border-bonewhite/15 pb-2.5 text-ink dark:text-bonewhite focus:outline-none focus:border-ember-500 dark:focus:border-ember-400 transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] tracking-widest2 uppercase text-ink/50 dark:text-bonewhite/45">
                        Email
                      </label>
                      <input
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        className="w-full mt-2 bg-transparent border-b border-ink/15 dark:border-bonewhite/15 pb-2.5 text-ink dark:text-bonewhite focus:outline-none focus:border-ember-500 dark:focus:border-ember-400 transition-colors"
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-widest2 uppercase text-ink/50 dark:text-bonewhite/45">
                      Message
                    </label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className="w-full mt-2 bg-transparent border-b border-ink/15 dark:border-bonewhite/15 pb-2.5 text-ink dark:text-bonewhite focus:outline-none focus:border-ember-500 dark:focus:border-ember-400 transition-colors resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>
                  <RippleButton type="submit" className="w-full" size="lg">
                    Send Message
                  </RippleButton>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

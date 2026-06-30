import { useState, type FormEvent, type ElementType } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, Mail, Phone, User, Check, Flame } from 'lucide-react';
import Reveal from '../ui/Reveal';
import RippleButton from '../ui/RippleButton';
import EmberField from '../ui/EmberField';

interface FormField {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

const initialForm: FormField = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
};

function FloatingInput({
  label,
  icon: Icon,
  type = 'text',
  value,
  onChange,
  name,
  required = true,
}: {
  label: string;
  icon: ElementType;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  name: string;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;

  return (
    <div className="relative">
      <div
        className={`absolute left-0 top-4 transition-colors duration-300 ${
          focused ? 'text-ember-500 dark:text-ember-400' : 'text-ink/35 dark:text-bonewhite/35'
        }`}
      >
        <Icon size={16} />
      </div>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full bg-transparent border-b border-ink/15 dark:border-bonewhite/15 pl-7 pt-5 pb-2.5 text-ink dark:text-bonewhite placeholder-transparent focus:outline-none focus:border-ember-500 dark:focus:border-ember-400 transition-colors duration-300 [color-scheme:light] dark:[color-scheme:dark]"
        placeholder={label}
      />
      <label
        htmlFor={name}
        className={`absolute left-7 transition-all duration-300 pointer-events-none ${
          focused || filled
            ? '-top-0.5 text-[10px] tracking-widest2 uppercase font-mono text-ember-500 dark:text-ember-400'
            : 'top-4 text-sm text-ink/45 dark:text-bonewhite/40'
        }`}
      >
        {label}
      </label>
      <motion.div
        className="absolute bottom-0 left-0 h-px bg-ember-500 dark:bg-ember-400"
        initial={{ width: '0%' }}
        animate={{ width: focused ? '100%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export default function Reservations() {
  const [form, setForm] = useState<FormField>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormField) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm(initialForm);
    }, 3500);
  };

  return (
    <section
      id="reservations"
      className="relative py-28 lg:py-36 bg-ink overflow-hidden"
    >
      <EmberField density={22} className="opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink" />

      <div className="relative container-px grid lg:grid-cols-2 gap-16 items-center">
        {/* Illustration / Info side */}
        <Reveal direction="left">
          <span className="eyebrow">Reserve Your Table</span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-bonewhite mt-4 text-balance">
            Twenty-eight seats.
            <br />
            <span className="italic text-brass-300">One unforgettable night.</span>
          </h2>
          <p className="mt-6 text-bonewhite/55 leading-relaxed max-w-md">
            Reservations open thirty days in advance. For parties larger than
            eight, please contact us directly to arrange the Chef&rsquo;s
            Table or Ember Lounge.
          </p>

          <div className="mt-10 relative w-full max-w-md aspect-square">
            <motion.div
              className="absolute inset-0 rounded-full border border-brass-400/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-8 rounded-full border border-ember-400/15"
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brass-400/20 to-ember-500/20 flex items-center justify-center text-ember-400">
                <Flame size={36} strokeWidth={1.3} />
              </div>
            </motion.div>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-brass-300"
                style={{
                  top: `${50 + 42 * Math.sin((i * Math.PI) / 3)}%`,
                  left: `${50 + 42 * Math.cos((i * Math.PI) / 3)}%`,
                }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
          </div>
        </Reveal>

        {/* Form side */}
        <Reveal direction="right" delay={0.15}>
          <div className="panel-glass rounded-3xl p-8 sm:p-10 shadow-soft-xl relative overflow-hidden">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="py-16 flex flex-col items-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 }}
                    className="w-16 h-16 rounded-full bg-ember-500 flex items-center justify-center text-bonewhite mb-6"
                  >
                    <Check size={28} />
                  </motion.div>
                  <h3 className="font-display text-2xl text-bonewhite">Request received</h3>
                  <p className="text-bonewhite/55 mt-2 text-sm max-w-xs">
                    We&rsquo;ll confirm your table by email within the hour.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-7"
                >
                  <FloatingInput
                    label="Full Name"
                    icon={User}
                    name="name"
                    value={form.name}
                    onChange={update('name')}
                  />
                  <div className="grid sm:grid-cols-2 gap-7">
                    <FloatingInput
                      label="Email Address"
                      icon={Mail}
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={update('email')}
                    />
                    <FloatingInput
                      label="Phone Number"
                      icon={Phone}
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={update('phone')}
                    />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-7">
                    <FloatingInput
                      label="Date"
                      icon={Calendar}
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={update('date')}
                    />
                    <FloatingInput
                      label="Time"
                      icon={Clock}
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={update('time')}
                    />
                    <FloatingInput
                      label="Guests"
                      icon={Users}
                      type="number"
                      name="guests"
                      value={form.guests}
                      onChange={update('guests')}
                    />
                  </div>

                  <RippleButton type="submit" className="w-full mt-4" size="lg">
                    Reserve Table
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

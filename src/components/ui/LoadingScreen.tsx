import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  show: boolean;
}

export default function LoadingScreen({ show }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            className="relative w-20 h-20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <svg viewBox="0 0 80 80" className="w-full h-full">
              <motion.circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="#332821"
                strokeWidth="1"
              />
              <motion.circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="#C9A24B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="214"
                initial={{ strokeDashoffset: 214 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.6, ease: 'easeInOut' }}
              />
            </svg>
            <motion.div
              className="absolute inset-0 flex items-center justify-center font-display text-brass-300 text-2xl italic"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              E
            </motion.div>
          </motion.div>
          <motion.p
            className="mt-6 font-mono text-[10px] tracking-widest2 uppercase text-bonewhite/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Ember &amp; Ash
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

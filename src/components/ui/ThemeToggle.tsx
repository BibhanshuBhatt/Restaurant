import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative w-14 h-8 rounded-full border border-ink/15 dark:border-bonewhite/15 bg-bone-raised dark:bg-ink-raised transition-colors duration-300 flex items-center px-1"
    >
      <motion.div
        className="w-6 h-6 rounded-full bg-gradient-to-br from-brass-300 to-ember-500 flex items-center justify-center shadow-brass-glow"
        animate={{ x: isDark ? 24 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        {isDark ? (
          <Moon size={12} className="text-ink" strokeWidth={2.5} />
        ) : (
          <Sun size={12} className="text-ink" strokeWidth={2.5} />
        )}
      </motion.div>
    </button>
  );
}

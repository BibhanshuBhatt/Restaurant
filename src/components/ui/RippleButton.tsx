import { motion } from 'framer-motion';
import { useState, type ReactNode, type MouseEvent } from 'react';

interface RippleButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
  icon?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function RippleButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  icon,
  size = 'md',
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 700);
    onClick?.();
  };

  const baseStyles =
    'relative inline-flex items-center justify-center gap-2.5 font-mono uppercase tracking-widest2 overflow-hidden transition-colors duration-300 disabled:opacity-50';

  const sizeStyles = {
    sm: 'px-5 py-2.5 text-[10px]',
    md: 'px-8 py-4 text-xs',
    lg: 'px-10 py-5 text-sm',
  };

  const variantStyles = {
    primary: 'bg-ember-500 text-bonewhite hover:bg-ember-400 shadow-ember-glow',
    outline:
      'border border-ink/25 dark:border-bonewhite/25 text-ink dark:text-bonewhite hover:border-brass-400 hover:text-brass-500 dark:hover:text-brass-300',
    ghost: 'text-ink dark:text-bonewhite hover:text-brass-500 dark:hover:text-brass-300',
  };

  return (
    <motion.button
      type={type}
      onClick={handleClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <span className="relative z-10 flex items-center gap-2.5">
        {children}
        {icon}
      </span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute rounded-full bg-bonewhite/40 dark:bg-bonewhite/30 pointer-events-none animate-ping"
          style={{
            left: r.x - 6,
            top: r.y - 6,
            width: 12,
            height: 12,
            animationDuration: '700ms',
            animationIterationCount: 1,
          }}
        />
      ))}
    </motion.button>
  );
}

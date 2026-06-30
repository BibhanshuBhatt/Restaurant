import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useAnimatedCounter } from '../../hooks/useInteractions';

interface CounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export default function AnimatedCounter({
  target,
  suffix = '',
  prefix = '',
  duration = 2200,
  className = '',
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const value = useAnimatedCounter(target, duration, inView);

  return (
    <span ref={ref} className={`font-feature-tabular ${className}`}>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

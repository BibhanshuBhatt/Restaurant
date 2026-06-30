import { useEffect, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme';

interface EmberFieldProps {
  density?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  driftPhase: number;
  opacity: number;
  hue: 'brass' | 'ember';
}

export default function EmberField({ density = 35, className = '' }: EmberFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const { theme } = useTheme();
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const initParticles = () => {
      particlesRef.current = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 2,
        speed: 0.15 + Math.random() * 0.45,
        drift: 0.3 + Math.random() * 0.7,
        driftPhase: Math.random() * Math.PI * 2,
        opacity: 0.15 + Math.random() * 0.55,
        hue: Math.random() > 0.6 ? 'ember' : 'brass',
      }));
    };
    initParticles();

    const brassColor = (a: number) => `rgba(201, 162, 75, ${a})`;
    const emberColor = (a: number) => `rgba(232, 99, 58, ${a})`;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';

      for (const p of particlesRef.current) {
        p.y -= p.speed;
        p.driftPhase += 0.01;
        p.x += Math.sin(p.driftPhase) * 0.15 * p.drift;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const fade = isDark ? p.opacity : p.opacity * 0.55;
        const color = p.hue === 'ember' ? emberColor(fade) : brassColor(fade);

        ctx.beginPath();
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        glow.addColorStop(0, color);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = p.hue === 'ember' ? emberColor(fade * 1.4) : brassColor(fade * 1.4);
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafRef.current = requestAnimationFrame(draw);
      }
    };

    if (prefersReduced) {
      // Draw a single static frame
      draw();
    } else {
      rafRef.current = requestAnimationFrame(draw);
    }

    const onResize = () => {
      resize();
      initParticles();
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [density, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}

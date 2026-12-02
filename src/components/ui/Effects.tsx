import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
}

/** Aceternity-style glassmorphic card with cursor-tracking spotlight + Motion hover lift. */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(16, 185, 129, 0.16)',
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }}
      className={cn(
        'relative overflow-hidden rounded-2xl border border-white/12 bg-slate-950/55 backdrop-blur-xl shadow-2xl shadow-black/40 transition-colors hover:border-white/25',
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/** Magic UI-style animated shimmer text. */
export function ShimmerText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'animate-shimmer-text bg-gradient-to-r from-emerald-300 via-amber-200 to-emerald-400 bg-clip-text text-transparent',
        className
      )}
    >
      {children}
    </span>
  );
}

/** Animated glowing border beam accent with customizable colors. */
export function BorderBeam({
  className,
  primaryColor = 'rgba(16,185,129,0.78)',
  secondaryColor = 'rgba(251,191,36,0.78)',
}: {
  className?: string;
  primaryColor?: string;
  secondaryColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 rounded-2xl overflow-hidden',
        className
      )}
    >
      <div
        className="absolute -inset-[120%] opacity-45"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg 300deg, ${primaryColor} 330deg, ${secondaryColor} 355deg, transparent 360deg)`,
          animation: 'border-beam-spin 7s linear infinite',
        }}
      />
      <div className="absolute inset-[1px] rounded-[15px] bg-slate-950/90" />
    </div>
  );
}

/** Smooth counting KPI ticker. */
export function NumberTicker({
  value,
  prefix = '',
  suffix = '',
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = display;
    const diff = value - start;
    const durationFrames = 26;

    let rafId: number;
    const tick = () => {
      frame += 1;
      const progress = Math.min(1, frame / durationFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span className={className}>
      {prefix}
      {display.toLocaleString('en-BD')}
      {suffix}
    </span>
  );
}

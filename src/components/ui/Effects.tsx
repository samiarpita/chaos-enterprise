import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  enableTilt?: boolean;
  onClick?: () => void;
}

/**
 * Aceternity + Motion glassmorphic card:
 * - Cursor-tracking radial spotlight glow
 * - Subtle 3D magnetic tilt on mouse move
 * - Smooth spring lift on hover
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(16, 185, 129, 0.18)',
  enableTilt = false,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPos({ x, y });

    if (enableTilt) {
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;
      setTilt({ rx: ny * -6, ry: nx * 6 });
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
        y: hovered ? -4 : 0,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      style={{ transformStyle: 'preserve-3d', perspective: 900 }}
      className={cn(
        'relative overflow-hidden rounded-2xl border border-white/12 bg-slate-950/60 backdrop-blur-xl shadow-2xl shadow-black/45 transition-colors hover:border-white/28',
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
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

/** Smooth horizontal live marquee ticker for real-time store & cluster updates. */
export function LiveTickerBar({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden rounded-xl border border-emerald-400/20 bg-slate-950/70 py-2 backdrop-blur-md">
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap px-4 text-xs font-medium text-slate-200"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

import { useRef, useState } from 'react';
import { motion } from 'motion/react';

/**
 * Interactive 3D Isometric Storefront Showcase for the Shopkeeper Portal:
 * - Displays the 3D isometric shop artwork (/media/portal-3d-storefront.jpg)
 *   with smooth cursor-reactive 3D perspective tilt & soft floating motion
 */
export function Portal3DStorefront() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const frameRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: ny * -9, ry: nx * 9 });
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{ perspective: 1000 }}
      className="mt-4 flex items-center justify-center"
    >
      <motion.div
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          y: [0, -6, 0],
        }}
        transition={{
          rotateX: { type: 'spring', stiffness: 220, damping: 20 },
          rotateY: { type: 'spring', stiffness: 220, damping: 20 },
          y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full overflow-hidden rounded-2xl border border-amber-400/25 bg-stone-950/70 shadow-2xl shadow-black/60"
      >
        <img
          src="/media/portal-3d-storefront.jpg"
          alt="3D Isometric Mudi Dokan Storefront"
          className="h-[310px] w-full object-cover object-center sm:h-[350px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 52%, rgba(12,10,9,0.62) 100%)',
          }}
        />
      </motion.div>
    </div>
  );
}

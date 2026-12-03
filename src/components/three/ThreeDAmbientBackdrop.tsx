import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { PAGE_THEMES, type PageThemeKey } from '../../lib/pageThemes';

interface SparkleFieldProps {
  accentHex: string;
  secondaryHex: string;
}

/** Mouse-reactive and scroll-driven 3D sparkle particle field. */
function ScrollReactiveSparkleField({ accentHex, secondaryHex }: SparkleFieldProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const scrollProgress = Math.min(1, window.scrollY / 900);
    const targetX = state.pointer.y * 0.08 + scrollProgress * 0.22;
    const targetY = state.pointer.x * 0.14 + scrollProgress * 0.45;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.025
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.012,
      0.025
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      scrollProgress * 0.65,
      0.025
    );
  });

  return (
    <group ref={groupRef}>
      <Sparkles
        count={65}
        scale={[12, 7, 5]}
        size={2.2}
        speed={0.12}
        noise={0.4}
        color={accentHex}
        opacity={0.58}
      />
      <Sparkles
        count={38}
        scale={[10, 6, 4]}
        size={1.7}
        speed={0.08}
        noise={0.35}
        color={secondaryHex}
        opacity={0.42}
      />
    </group>
  );
}

const BLENDED_BACKDROP_IMAGES: Partial<Record<PageThemeKey, string>> = {
  risk: '/media/risk-observatory-bg.jpg',
  forecast: '/media/forecast-ai-bg.jpg',
  inventory: '/media/inventory-cart-bg.jpg',
};

/**
 * Live React Three Fiber 3D Sparkles + Blended Page Backdrop
 * (Risk Radar, Expiry Rescue, Stock Exchange, Inventory, Demand Forecast).
 */
export function ThreeDAmbientBackdrop({ themeKey }: { themeKey: PageThemeKey }) {
  const theme = PAGE_THEMES[themeKey];
  const blendedBgRef = useRef<HTMLImageElement>(null);
  const bgImageSrc = BLENDED_BACKDROP_IMAGES[themeKey];

  useEffect(() => {
    if (!bgImageSrc || !blendedBgRef.current) return;

    const tween = gsap.fromTo(
      blendedBgRef.current,
      { scale: 1.03 },
      { scale: 1.1, duration: 15, repeat: -1, yoyo: true, ease: 'sine.inOut' }
    );

    const onMove = (e: MouseEvent) => {
      if (!blendedBgRef.current) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      gsap.to(blendedBgRef.current, {
        x: nx * -24,
        y: ny * -16,
        duration: 1.0,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      tween.kill();
      window.removeEventListener('mousemove', onMove);
    };
  }, [bgImageSrc]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden bg-slate-950 pointer-events-none select-none"
    >
      {/* Blended page-specific atmospheric image (Risk Radar, Forecast, Inventory) */}
      {bgImageSrc && (
        <img
          ref={blendedBgRef}
          src={bgImageSrc}
          alt=""
          className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] object-cover object-center opacity-44 blur-[1px] will-change-transform"
        />
      )}

      {/* Atmospheric theme radial glow */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: theme.backdropGradient }}
      />

      {/* Interactive Mouse & Scroll-Reactive 3D R3F Sparkles */}
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        className="relative z-10 h-full w-full"
      >
        <ScrollReactiveSparkleField
          accentHex={theme.accentHex}
          secondaryHex={theme.secondaryHex}
        />
      </Canvas>

      {/* Subtle architectural perspective grid at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-64 opacity-[0.06]"
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.accentHex} 1px, transparent 1px), linear-gradient(to bottom, ${theme.accentHex} 1px, transparent 1px)`,
          backgroundSize: '44px 44px',
          maskImage: 'linear-gradient(to top, black, transparent)',
        }}
      />
    </div>
  );
}

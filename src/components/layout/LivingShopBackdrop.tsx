import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PAGE_THEMES, type PageThemeKey } from '../../lib/pageThemes';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface LivingShopBackdropProps {
  intensity?: 'hero' | 'dashboard';
  themeKey?: PageThemeKey;
}

/**
 * Living Grocery Market Glass-Stage Backdrop:
 * - Uses the blended grocery market aisle photo (/media/grocery-market-bg.jpg)
 * - Optional drop-in real looping video (/media/mudi-shop-loop.mp4)
 * - Continuous ambient aisle dolly + scroll-scrubbed forward walkthrough + mouse 3D tilt
 * - Harmonious per-page color blend scrim so foreground UI stays crisp & legible
 */
export function LivingShopBackdrop({
  intensity = 'dashboard',
  themeKey = 'dashboard',
}: LivingShopBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const scrollZoomRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const theme = PAGE_THEMES[themeKey];
  const isHero = intensity === 'hero';

  useGSAP(
    () => {
      if (!bgLayerRef.current || !scrollZoomRef.current) return;

      gsap.fromTo(
        bgLayerRef.current,
        { scale: 1.03 },
        {
          scale: 1.11,
          duration: 14,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );

      gsap.to(scrollZoomRef.current, {
        scale: 1.16,
        yPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.7,
        },
      });
    },
    { scope: containerRef }
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgLayerRef.current) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      gsap.to(bgLayerRef.current, {
        x: nx * -42,
        y: ny * -28,
        rotationY: nx * 3.8,
        rotationX: ny * -2.8,
        duration: 0.9,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden bg-stone-950 pointer-events-none select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Scroll-Driven + Mouse-Parallax Grocery Market Photo */}
      <div ref={scrollZoomRef} className="absolute inset-0 will-change-transform">
        <div
          ref={bgLayerRef}
          className="absolute -inset-10 will-change-transform"
          style={{ transformOrigin: '50% 55%' }}
        >
          <img
            src="/media/grocery-market-bg.jpg"
            alt="Busy neighbourhood grocery market"
            className={`h-full w-full object-cover object-center transition-opacity duration-700 ${
              isHero ? 'opacity-85' : 'opacity-65'
            }`}
          />

          <video
            autoPlay
            loop
            muted
            playsInline
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              videoReady ? (isHero ? 'opacity-85' : 'opacity-65') : 'opacity-0'
            }`}
          >
            <source src="/media/mudi-shop-loop.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Harmonious Per-Page Color Tint */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: theme.backdropGradient }}
      />
    </div>
  );
}

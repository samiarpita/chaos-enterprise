import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PAGE_THEMES, type PageThemeKey } from '../../lib/pageThemes';

gsap.registerPlugin(useGSAP);

interface LivingShopBackdropProps {
  intensity?: 'hero' | 'dashboard';
  themeKey?: PageThemeKey;
}

/**
 * Living Grocery Market Glass-Stage Backdrop:
 * - Uses the blended warm grocery market aisle photo (/media/grocery-market-bg.jpg)
 * - Continuous ambient forward-aisle dolly motion + optional real video upgrade
 * - Moving shoppers carrying paper grocery bags in both hands:
 *   1) Continuous aisle walkers strolling past shelves
 *   2) Mouse-reactive walkers & perspective shift: moving the mouse UP/DOWN/LEFT/RIGHT
 *      dynamically advances/tilts the aisle and animates shoppers walking!
 * - Harmonious per-page color blend scrim so foreground UI stays crisp & cohesive
 */
export function LivingShopBackdrop({
  intensity = 'dashboard',
  themeKey = 'dashboard',
}: LivingShopBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const mouseShopperNearRef = useRef<HTMLDivElement>(null);
  const mouseShopperMidRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const theme = PAGE_THEMES[themeKey];
  const isHero = intensity === 'hero';

  // Continuous living market camera drift + subtle aisle zoom
  useGSAP(
    () => {
      if (!bgLayerRef.current) return;

      gsap.to(bgLayerRef.current, {
        scale: 1.11,
        duration: 16,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: containerRef }
  );

  // Interactive mouse movement (up/down/left/right) drives aisle tilt AND walking shoppers
  useEffect(() => {
    let walkPhase = 0;
    let lastX = window.innerWidth / 2;
    let lastY = window.innerHeight / 2;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5; // -0.5 to 0.5
      const ny = e.clientY / window.innerHeight - 0.5; // -0.5 to 0.5

      const deltaDist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
      walkPhase += Math.min(0.45, deltaDist * 0.015);

      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          x: nx * -26,
          y: ny * -18,
          rotationY: nx * 2.2,
          rotationX: ny * -1.8,
          duration: 1.1,
          ease: 'power2.out',
        });
      }

      // Moving mouse up/down pushes shoppers forward/deeper along the aisle with walking stride bob
      const strideBob = Math.sin(walkPhase * 2.4) * 5;
      const strideTilt = Math.cos(walkPhase * 2.4) * 1.4;

      if (mouseShopperNearRef.current) {
        gsap.to(mouseShopperNearRef.current, {
          x: nx * 70,
          y: ny * 46 + strideBob,
          scale: 1 + ny * 0.22,
          rotation: strideTilt,
          duration: 0.75,
          ease: 'power2.out',
        });
      }

      if (mouseShopperMidRef.current) {
        gsap.to(mouseShopperMidRef.current, {
          x: nx * -48,
          y: ny * -30 - strideBob * 0.6,
          scale: 0.85 - ny * 0.14,
          rotation: -strideTilt * 0.8,
          duration: 0.9,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-stone-950 pointer-events-none select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Layer A: Blended Uploaded Grocery Market Photo + Optional Looping Video */}
      <div
        ref={bgLayerRef}
        className="absolute -inset-8 will-change-transform"
        style={{ transformOrigin: '50% 56%' }}
      >
        <img
          src="/media/grocery-market-bg.jpg"
          alt=""
          className={`h-full w-full object-cover object-center transition-opacity duration-700 ${
            isHero ? 'opacity-58' : 'opacity-36'
          }`}
        />

        {/* Optional drop-in real looping grocery video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            videoReady ? (isHero ? 'opacity-60' : 'opacity-38') : 'opacity-0'
          }`}
        >
          <source src="/media/mudi-shop-loop.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Layer B: Blended Moving Shoppers Carrying Paper Shopping Bags */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Continuous Aisle Walker 1 (Left-to-Right across lower aisle) */}
        <div
          className={`animate-shopper-ltr absolute bottom-[10%] left-0 ${
            isHero ? 'opacity-55' : 'opacity-38'
          }`}
        >
          <BlendedShopperWithBags scale={1.12} accentHex={theme.secondaryHex} />
        </div>

        {/* Continuous Aisle Walker 2 (Right-to-Left mid-aisle) */}
        <div
          className={`animate-shopper-rtl absolute bottom-[21%] left-0 ${
            isHero ? 'opacity-42' : 'opacity-28'
          }`}
        >
          <BlendedShopperWithBags scale={0.82} accentHex={theme.accentHex} />
        </div>

        {/* Mouse-Reactive Foreground/Midground Walkers (respond directly to up/down/left/right mouse moves) */}
        <div
          ref={mouseShopperNearRef}
          className={`absolute bottom-[8%] left-[26%] will-change-transform ${
            isHero ? 'opacity-48' : 'opacity-32'
          }`}
        >
          <BlendedShopperWithBags scale={1.18} accentHex={theme.secondaryHex} />
        </div>

        <div
          ref={mouseShopperMidRef}
          className={`absolute bottom-[23%] left-[52%] will-change-transform ${
            isHero ? 'opacity-38' : 'opacity-26'
          }`}
        >
          <BlendedShopperWithBags scale={0.78} accentHex={theme.accentHex} />
        </div>
      </div>

      {/* Layer C: Harmonious Per-Page Color Blend & Soft Readability Scrim */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: theme.backdropGradient }}
      />

      {/* Subtle warm depth vignette keeping edges grounded & foreground cards sharp */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/55" />
    </div>
  );
}

/**
 * Soft-blended shopper figure holding two paper grocery bags (matching the warm market photo).
 * Uses soft blur + radial ground shadow + subtle stride animation so it merges naturally into the aisle.
 */
function BlendedShopperWithBags({
  scale = 1,
  accentHex = '#f59e0b',
}: {
  scale?: number;
  accentHex?: string;
}) {
  return (
    <div className="relative flex flex-col items-center">
      <svg
        width={76 * scale}
        height={138 * scale}
        viewBox="0 0 76 138"
        fill="none"
        className="animate-aisle-bob blur-[1.1px]"
      >
        {/* Warm aura glow around shoulders */}
        <ellipse cx="38" cy="46" rx="22" ry="30" fill={accentHex} fillOpacity="0.08" />

        {/* Head & hair */}
        <circle cx="38" cy="18" r="9.5" fill="rgba(245, 224, 195, 0.42)" />
        <path
          d="M29 17C29 11 33 8 38 8C43 8 47 11 47 18C45 14 32 14 29 17Z"
          fill="rgba(41, 37, 36, 0.55)"
        />

        {/* Coat / Jacket */}
        <path
          d="M25 32C25 28.5 29 26.5 38 26.5C47 26.5 51 28.5 51 32L53 72H23L25 32Z"
          fill="rgba(28, 25, 23, 0.56)"
        />

        {/* Walking legs */}
        <path
          d="M28 72L20 124H27L36 78L46 124H53L46 72H28Z"
          fill="rgba(28, 25, 23, 0.52)"
        />

        {/* Left & Right Arms holding paper bags */}
        <path
          d="M24 36L14 66"
          stroke="rgba(28, 25, 23, 0.55)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M52 36L62 66"
          stroke="rgba(28, 25, 23, 0.55)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Left Paper Grocery Bag */}
        <path d="M8 65C8 61 16 61 16 65" stroke="rgba(214, 180, 140, 0.65)" strokeWidth="2" />
        <rect
          x="4"
          y="66"
          width="16"
          height="22"
          rx="2.5"
          fill="rgba(214, 174, 130, 0.55)"
          stroke="rgba(253, 230, 138, 0.35)"
          strokeWidth="1"
        />

        {/* Right Paper Grocery Bag */}
        <path d="M60 65C60 61 68 61 68 65" stroke="rgba(214, 180, 140, 0.65)" strokeWidth="2" />
        <rect
          x="56"
          y="66"
          width="16"
          height="22"
          rx="2.5"
          fill="rgba(214, 174, 130, 0.55)"
          stroke="rgba(253, 230, 138, 0.35)"
          strokeWidth="1"
        />
      </svg>

      {/* Soft floor shadow */}
      <div
        className="-mt-2 h-2.5 w-12 rounded-full bg-black/45 blur-sm"
        style={{ transform: `scale(${scale})` }}
      />
    </div>
  );
}

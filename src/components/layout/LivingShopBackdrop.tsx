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
 * - Uploaded grocery market aisle photo (/media/grocery-market-bg.jpg)
 * - Continuous ambient aisle dolly + SCROLL-SCRUBBED aisle walkthrough:
 *   scrolling down literally advances the camera & shoppers along the aisle!
 * - Mouse up/down/left/right dynamically shifts 3D perspective & walking stride
 */
export function LivingShopBackdrop({
  intensity = 'dashboard',
  themeKey = 'dashboard',
}: LivingShopBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const scrollZoomRef = useRef<HTMLDivElement>(null);
  const mouseShopperNearRef = useRef<HTMLDivElement>(null);
  const mouseShopperMidRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const theme = PAGE_THEMES[themeKey];
  const isHero = intensity === 'hero';

  // Continuous living market drift + scroll-linked aisle advance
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

      // Scroll-driven forward aisle walkthrough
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

  // Mouse + Scroll combined shopper stride
  useEffect(() => {
    let walkPhase = 0;
    let lastX = window.innerWidth / 2;
    let lastY = window.innerHeight / 2;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      const deltaDist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
      walkPhase += Math.min(0.65, deltaDist * 0.025);

      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          x: nx * -42,
          y: ny * -28,
          rotationY: nx * 3.8,
          rotationX: ny * -2.8,
          duration: 0.9,
          ease: 'power2.out',
        });
      }

      const strideBob = Math.sin(walkPhase * 2.6) * 8;
      const strideTilt = Math.cos(walkPhase * 2.6) * 2.4;

      if (mouseShopperNearRef.current) {
        gsap.to(mouseShopperNearRef.current, {
          x: nx * 100,
          y: ny * 65 + strideBob,
          scale: 1 + ny * 0.28,
          rotation: strideTilt,
          duration: 0.65,
          ease: 'power2.out',
        });
      }

      if (mouseShopperMidRef.current) {
        gsap.to(mouseShopperMidRef.current, {
          x: nx * -68,
          y: ny * -42 - strideBob * 0.7,
          scale: 0.88 - ny * 0.18,
          rotation: -strideTilt * 0.9,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
    };

    const handleScrollWalk = () => {
      const scrollRatio = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      const bob = Math.sin(window.scrollY * 0.045) * 9;
      const tilt = Math.cos(window.scrollY * 0.045) * 2.2;

      if (mouseShopperNearRef.current) {
        gsap.to(mouseShopperNearRef.current, {
          x: scrollRatio * 140,
          y: bob,
          scale: 1.05 + scrollRatio * 0.25,
          rotation: tilt,
          duration: 0.45,
          ease: 'power1.out',
        });
      }
      if (mouseShopperMidRef.current) {
        gsap.to(mouseShopperMidRef.current, {
          x: -scrollRatio * 110,
          y: -bob * 0.7,
          scale: 0.86 + scrollRatio * 0.18,
          rotation: -tilt,
          duration: 0.5,
          ease: 'power1.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScrollWalk, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScrollWalk);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden bg-stone-950 pointer-events-none select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Layer A: Scroll-Driven + Mouse-Parallax Grocery Market Photo */}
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

      {/* Layer B: Blended Moving Shoppers Carrying Paper Shopping Bags */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`animate-shopper-ltr absolute bottom-[8%] left-0 ${
            isHero ? 'opacity-85' : 'opacity-70'
          }`}
        >
          <BlendedShopperWithBags scale={1.18} accentHex={theme.secondaryHex} coatColor="#1e293b" />
        </div>

        <div
          className={`animate-shopper-rtl absolute bottom-[19%] left-0 ${
            isHero ? 'opacity-75' : 'opacity-58'
          }`}
        >
          <BlendedShopperWithBags scale={0.86} accentHex={theme.accentHex} coatColor="#4c1d95" />
        </div>

        <div
          ref={mouseShopperNearRef}
          className={`absolute bottom-[6%] left-[24%] will-change-transform ${
            isHero ? 'opacity-80' : 'opacity-62'
          }`}
        >
          <BlendedShopperWithBags scale={1.22} accentHex={theme.secondaryHex} coatColor="#0f172a" />
        </div>

        <div
          ref={mouseShopperMidRef}
          className={`absolute bottom-[20%] left-[56%] will-change-transform ${
            isHero ? 'opacity-70' : 'opacity-54'
          }`}
        >
          <BlendedShopperWithBags scale={0.82} accentHex={theme.accentHex} coatColor="#334155" />
        </div>
      </div>

      {/* Layer C: Harmonious Per-Page Color Tint */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: theme.backdropGradient }}
      />
    </div>
  );
}

function BlendedShopperWithBags({
  scale = 1,
  accentHex = '#f59e0b',
  coatColor = '#1e293b',
}: {
  scale?: number;
  accentHex?: string;
  coatColor?: string;
}) {
  return (
    <div className="relative flex flex-col items-center">
      <svg
        width={82 * scale}
        height={146 * scale}
        viewBox="0 0 82 146"
        fill="none"
        className="animate-aisle-bob drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
      >
        <ellipse cx="41" cy="52" rx="25" ry="34" fill={accentHex} fillOpacity="0.14" />
        <circle cx="41" cy="18" r="10" fill="rgba(245, 215, 185, 0.78)" />
        <path
          d="M31 18C31 10 35.5 7 41 7C46.5 7 51 10 51 18C48 13.5 34 13.5 31 18Z"
          fill="rgba(30, 27, 24, 0.85)"
        />
        <path
          d="M27 33C27 29 31 27 41 27C51 27 55 29 55 33L57 76H25L27 33Z"
          fill={coatColor}
          fillOpacity="0.82"
        />
        <path
          d="M30 76L21 130H29L39 82L49 130H57L49 76H30Z"
          fill="rgba(15, 23, 42, 0.82)"
        />
        <path
          d="M26 37L15 69"
          stroke={coatColor}
          strokeOpacity="0.85"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M56 37L67 69"
          stroke={coatColor}
          strokeOpacity="0.85"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path d="M9 68C9 63 18 63 18 68" stroke="rgba(253, 224, 171, 0.9)" strokeWidth="2.2" />
        <rect
          x="4"
          y="69"
          width="18"
          height="25"
          rx="2.5"
          fill="rgba(212, 163, 115, 0.88)"
          stroke="rgba(254, 243, 199, 0.55)"
          strokeWidth="1"
        />
        <path d="M64 68C64 63 73 63 73 68" stroke="rgba(253, 224, 171, 0.9)" strokeWidth="2.2" />
        <rect
          x="60"
          y="69"
          width="18"
          height="25"
          rx="2.5"
          fill="rgba(212, 163, 115, 0.88)"
          stroke="rgba(254, 243, 199, 0.55)"
          strokeWidth="1"
        />
      </svg>
      <div
        className="-mt-2.5 h-3 w-14 rounded-full bg-black/50 blur-sm"
        style={{ transform: `scale(${scale})` }}
      />
    </div>
  );
}

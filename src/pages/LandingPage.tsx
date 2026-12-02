import { Suspense, lazy, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Leaf,
  Radio,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react';
import { LivingShopBackdrop } from '../components/layout/LivingShopBackdrop';
import { ShimmerText, SpotlightCard } from '../components/ui/Effects';
import { PAGE_THEMES } from '../lib/pageThemes';

gsap.registerPlugin(useGSAP);

const HeroOrbitalScene = lazy(() =>
  import('../components/three/HeroOrbitalScene').then((m) => ({
    default: m.HeroOrbitalScene,
  }))
);

export function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const theme = PAGE_THEMES.landing;

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useGSAP(
    () => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
      });
    },
    { scope: heroRef }
  );

  return (
    <div ref={heroRef} className="relative min-h-screen overflow-x-hidden text-slate-100">
      {/* Uploaded grocery market photo + continuous & mouse-reactive moving shoppers */}
      <LivingShopBackdrop intensity="hero" themeKey="landing" />

      {/* Top Glass Header */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-amber-400 text-slate-950 shadow-lg shadow-emerald-500/30">
            <Store className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              MudiMitra
            </span>
            <p className="text-[11px] text-slate-300">
              মুদিমিত্র • Neighbourhood Retail Intelligence
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-200 backdrop-blur-md sm:inline-flex">
            <Radio className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
            Live Market Network
          </span>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/portal')}
            className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20`}
          >
            Shopkeeper Portal
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </header>

      {/* Unified Overview Stage */}
      <main className="relative z-20 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-12 lg:pt-10">
        {/* Left: Brand Story & Portal CTA */}
        <div className="space-y-6 lg:col-span-7">
          <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            AI-Powered Stock, Expiry Rescue & Local Shop Network
          </div>

          <h1 className="hero-reveal font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Smarter Inventory.{' '}
            <ShimmerText>Lower Losses.</ShimmerText>{' '}
            Stronger Local Shops.
          </h1>

          <p className="hero-reveal max-w-2xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
            Built for Bangladesh&apos;s <span className="font-semibold text-white">mudi dokans</span>.
            Predict customer demand before shelves run empty, rescue near-expiry stock before
            capital is lost, and connect with nearby shops for instant surplus exchange.
          </p>

          {/* Primary Action Buttons */}
          <div className="hero-reveal flex flex-wrap items-center gap-3 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/portal')}
              className={`flex items-center gap-2.5 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/25`}
            >
              Open Shopkeeper Portal
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/dashboard')}
              className="rounded-xl border border-white/20 bg-slate-900/55 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-emerald-400/40 hover:bg-slate-900/80"
            >
              Quick Demo Preview
            </motion.button>
          </div>

          {/* 3 Core Intelligence Cards */}
          <div className="hero-reveal grid gap-3 pt-2 sm:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: 'AI Risk Radar',
                desc: 'Flags expiry & stockout ৳ exposure early',
              },
              {
                icon: Leaf,
                title: 'Expiry Rescue',
                desc: 'Smart discount & bundle recovery plans',
              },
              {
                icon: TrendingUp,
                title: 'Stock Exchange',
                desc: 'Shop-to-shop surplus stock sharing',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightCard
                  key={item.title}
                  spotlightColor={theme.spotlightRgba}
                  className="p-4"
                >
                  <Icon className="h-5 w-5 text-emerald-400" />
                  <p className="mt-2.5 text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300/85">
                    {item.desc}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>

        {/* Right: Mouse-Following 3D Retail Orbital Node */}
        <div className="hero-reveal lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-slate-950/45 p-4 backdrop-blur-xl shadow-2xl">
            <div className="mb-2 flex items-center justify-between px-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-[11px] text-slate-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                Move cursor up/down to animate scene &amp; aisles
              </span>
            </div>
            <Suspense
              fallback={
                <div className="flex h-[360px] items-center justify-center text-sm text-slate-300">
                  Loading 3D retail core...
                </div>
              }
            >
              <HeroOrbitalScene />
            </Suspense>
            <div className="mt-2 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-slate-900/60 p-3 text-center">
              <div>
                <p className="font-display text-lg font-bold text-emerald-300">14</p>
                <p className="text-[11px] text-slate-400">Nearby Shops</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-amber-300">৳4,280</p>
                <p className="text-[11px] text-slate-400">Saved / Shop</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">94%</p>
                <p className="text-[11px] text-slate-400">Stock Health</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Leaf,
  Radio,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react';
import { LivingShopBackdrop } from '../components/layout/LivingShopBackdrop';
import { BorderBeam, ShimmerText, SpotlightCard } from '../components/ui/Effects';
import { PAGE_THEMES } from '../lib/pageThemes';

gsap.registerPlugin(useGSAP);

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
            onClick={() => navigate('/customer')}
            className="hidden rounded-xl border border-white/20 bg-slate-900/60 px-3.5 py-2 text-xs font-semibold text-emerald-200 backdrop-blur-md transition hover:border-emerald-400/45 sm:inline-flex"
          >
            Customer Portal
          </motion.button>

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
              onClick={() => navigate('/customer')}
              className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-5 py-3.5 text-sm font-semibold text-emerald-100 backdrop-blur-md transition hover:bg-emerald-500/25"
            >
              Customer Check &amp; Deals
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
                to: '/risk-radar',
              },
              {
                icon: Leaf,
                title: 'Expiry Rescue',
                desc: 'Smart discount & bundle recovery plans',
                to: '/expiry-rescue',
              },
              {
                icon: TrendingUp,
                title: 'Stock Exchange',
                desc: 'Shop-to-shop surplus stock sharing',
                to: '/stock-exchange',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightCard
                  key={item.title}
                  enableTilt
                  onClick={() => navigate(item.to)}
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

        {/* Right: Authentic Live MudiMitra Product Preview Card */}
        <div className="hero-reveal lg:col-span-5">
          <div className="relative rounded-3xl p-[1px]">
            <BorderBeam />
            <div className="relative z-10 space-y-3.5 rounded-3xl border border-white/12 bg-slate-950/70 p-5 backdrop-blur-2xl shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    Live Store Intelligence
                  </p>
                  <h2 className="font-display text-lg font-bold text-white">
                    Rahman Store • Mirpur 10
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Active
                </span>
              </div>

              {/* Preview 1: Mini Risk Alert */}
              <motion.div
                whileHover={{ x: 3 }}
                onClick={() => navigate('/risk-radar')}
                className="cursor-pointer rounded-2xl border border-rose-400/30 bg-rose-950/30 p-3.5 transition hover:border-rose-400/55"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-200">
                    <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                    High Expiry Risk Detected
                  </span>
                  <span className="font-display text-xs font-bold text-rose-300">
                    Est. Loss ৳340
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-200">
                  Olympic Biscuit (25 pkts) • Only ~8 pkts likely to sell in 5 days
                </p>
              </motion.div>

              {/* Preview 2: Dynamic Expiry Rescue Action */}
              <motion.div
                whileHover={{ x: 3 }}
                onClick={() => navigate('/expiry-rescue')}
                className="cursor-pointer rounded-2xl border border-teal-400/30 bg-teal-950/30 p-3.5 transition hover:border-teal-400/55"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-200">
                    <CheckCircle2 className="h-3.5 w-3.5 text-lime-400" />
                    Rescue Recommendation
                  </span>
                  <span className="font-display text-xs font-bold text-lime-300">
                    Recover +৳245
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-200">
                  Apply 12% shelf markdown (৳22/pkt) to clear stock before expiry
                </p>
              </motion.div>

              {/* Preview 3: Neighbourhood Stock Exchange Match */}
              <motion.div
                whileHover={{ x: 3 }}
                onClick={() => navigate('/stock-exchange')}
                className="cursor-pointer rounded-2xl border border-sky-400/30 bg-sky-950/30 p-3.5 transition hover:border-sky-400/55"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200">
                    <ArrowLeftRight className="h-3.5 w-3.5 text-sky-400" />
                    Stock Exchange Match • 0.6 km
                  </span>
                  <span className="rounded-md bg-sky-500/20 px-2 py-0.5 text-[10px] font-bold text-sky-200">
                    15 Packs
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-200">
                  Rahman Store → Karim Varieties: Maggi Noodles surplus transfer
                </p>
              </motion.div>

              {/* Bottom KPI Summary */}
              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-slate-900/65 p-3 text-center">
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
        </div>
      </main>
    </div>
  );
}

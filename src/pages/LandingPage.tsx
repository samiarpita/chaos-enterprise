import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Leaf,
  Mic,
  Radio,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { LivingShopBackdrop } from '../components/layout/LivingShopBackdrop';
import { BorderBeam, ShimmerText, SpotlightCard } from '../components/ui/Effects';
import { ScrollProgressBar } from '../components/ui/ScrollProgressBar';
import { PAGE_THEMES } from '../lib/pageThemes';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Bangla Voice & Barcode Entry',
    desc: 'Log daily counter sales & batch expiry dates in seconds via Bangla voice confirmation or barcode scan.',
    accent: 'from-emerald-400 to-teal-400',
    icon: Mic,
  },
  {
    step: '02',
    title: 'AI Demand Forecasting',
    desc: 'Predicts pre-weekend cooking oil & snack spikes so shops order exact stock from distributors.',
    accent: 'from-amber-400 to-yellow-400',
    icon: TrendingUp,
  },
  {
    step: '03',
    title: 'Risk Radar & Expiry Rescue',
    desc: 'Detects exposed ৳ loss early and suggests smart 10–15% markdowns or bundles before expiry.',
    accent: 'from-rose-400 to-amber-400',
    icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'Neighbourhood Stock Exchange',
    desc: 'Transfers eligible surplus stock to nearby shops facing shortages—zero waste, higher margins.',
    accent: 'from-sky-400 to-indigo-400',
    icon: ArrowLeftRight,
  },
];

export function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const railTrackRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const theme = PAGE_THEMES.landing;

  // Frame-synced Lenis + GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useGSAP(
    () => {
      // Hero stagger entrance
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
      });

      // Scroll-scrubbed horizontal glide across the 4 pipeline stages
      if (railTrackRef.current) {
        gsap.fromTo(
          railTrackRef.current,
          { x: 90, opacity: 0.65 },
          {
            x: -60,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.pipeline-section',
              start: 'top 85%',
              end: 'bottom 25%',
              scrub: 0.9,
            },
          }
        );
      }

      // Scroll-scrubbed 3D card unfold for pipeline items
      gsap.from('.pipeline-card', {
        y: 55,
        scale: 0.9,
        rotateX: 12,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pipeline-section',
          start: 'top 78%',
          end: 'top 28%',
          scrub: 0.8,
        },
      });

      // Before vs After opposing slide-in on scroll
      gsap.from('.compare-left', {
        x: -70,
        opacity: 0,
        scale: 0.94,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.compare-section',
          start: 'top 82%',
          end: 'top 38%',
          scrub: 0.85,
        },
      });

      gsap.from('.compare-right', {
        x: 70,
        opacity: 0,
        scale: 0.94,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.compare-section',
          start: 'top 82%',
          end: 'top 38%',
          scrub: 0.85,
        },
      });
    },
    { scope: heroRef }
  );

  return (
    <div ref={heroRef} className="relative min-h-screen overflow-x-hidden text-slate-100">
      <ScrollProgressBar themeKey="landing" />
      <LivingShopBackdrop intensity="hero" themeKey="landing" />

      {/* Sticky Top Glass Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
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
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-200 backdrop-blur-md md:inline-flex">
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
        </div>
      </header>

      {/* STAGE 1: Hero + Live Store Intelligence Card */}
      <section className="relative z-20 mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
              AI-Powered Stock, Expiry Rescue &amp; Local Shop Network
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

                <motion.div
                  whileHover={{ x: 4 }}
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

                <motion.div
                  whileHover={{ x: 4 }}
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

                <motion.div
                  whileHover={{ x: 4 }}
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
        </div>

        {/* Animated Scroll Cue */}
        <div className="mt-10 flex justify-center">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/60 px-4 py-1.5 text-xs text-slate-300 backdrop-blur-md"
          >
            Scroll to walk through the live MudiMitra engine
            <ChevronDown className="h-4 w-4 text-emerald-400" />
          </motion.div>
        </div>
      </section>

      {/* STAGE 2: Scroll-Scrubbed 4-Step Pipeline Rail */}
      <section className="pipeline-section relative z-20 mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 text-center">
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
            How MudiMitra Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            From Counter Voice Entry to <ShimmerText>Zero-Waste Rescue</ShimmerText>
          </h2>
        </div>

        <div
          ref={railTrackRef}
          style={{ perspective: '1000px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PIPELINE_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightCard
                key={item.step}
                enableTilt
                spotlightColor={theme.spotlightRgba}
                className="pipeline-card p-6"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-slate-950 shadow-lg`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-2xl font-bold text-white/20">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* STAGE 3: Scroll-Driven Before vs. After Comparison + Portal Launchpad */}
      <section className="compare-section relative z-20 mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <SpotlightCard
            spotlightColor="rgba(244, 63, 94, 0.16)"
            className="compare-left border-rose-400/25 p-6 sm:p-8"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-200">
              <XCircle className="h-3.5 w-3.5" />
              Traditional Mudi Dokan
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              Guesswork &amp; Silent Shelf Losses
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>• Manual paper khata — no visibility into slow-moving batches</li>
              <li>• Goods expire on back shelves before anyone notices</li>
              <li>• Top-selling oil &amp; noodles run out before weekend rush</li>
              <li>• Shops operate alone with zero nearby surplus sharing</li>
            </ul>
          </SpotlightCard>

          <SpotlightCard
            spotlightColor="rgba(16, 185, 129, 0.2)"
            className="compare-right border-emerald-400/35 p-6 sm:p-8"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              With MudiMitra Network
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              Connected Retail Intelligence
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>• Bangla voice &amp; barcode logs batches in seconds</li>
              <li>• AI Risk Radar calculates ৳ exposure days before expiry</li>
              <li>• Dynamic Rescue clears stock via markdowns &amp; local deals</li>
              <li>• 14 nearby shops balance stock via Neighbourhood Exchange</li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/portal')}
                className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg`}
              >
                Launch Shopkeeper Portal
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.button>
              <button
                type="button"
                onClick={() => navigate('/customer')}
                className="rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                Open Customer Portal
              </button>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  );
}

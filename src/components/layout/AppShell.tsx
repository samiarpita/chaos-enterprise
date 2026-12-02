import React, { Suspense, lazy, useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeftRight,
  BarChart3,
  LayoutDashboard,
  LogOut,
  Menu,
  Mic,
  PackageSearch,
  Radio,
  ShieldAlert,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { getThemeForPath } from '../../lib/pageThemes';
import { LivingShopBackdrop } from './LivingShopBackdrop';
import { ScrollProgressBar } from '../ui/ScrollProgressBar';
import { BanglaVoiceDrawer } from '../voice/BanglaVoiceDrawer';
import { cn } from '../../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const ThreeDAmbientBackdrop = lazy(() =>
  import('../three/ThreeDAmbientBackdrop').then((m) => ({
    default: m.ThreeDAmbientBackdrop,
  }))
);

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/risk-radar', label: 'AI Risk Radar', icon: ShieldAlert, badge: '3D' },
  { to: '/expiry-rescue', label: 'Expiry Rescue', icon: Sparkles },
  { to: '/stock-exchange', label: 'Stock Exchange', icon: ArrowLeftRight },
  { to: '/inventory', label: 'Smart Inventory', icon: PackageSearch },
  { to: '/forecast', label: 'Demand Forecast', icon: BarChart3 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    activeShop,
    activeShopId,
    switchShop,
    logout,
    setVoiceDrawerOpen,
  } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const pageTheme = getThemeForPath(location.pathname);
  const isShopPhotoBackdrop = location.pathname.startsWith('/dashboard');

  // Smooth scrolling via Lenis synced frame-accurately with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleBackToPortal = () => {
    logout();
    navigate('/portal');
  };

  return (
    <div className="relative min-h-screen text-slate-100">
      <ScrollProgressBar themeKey={pageTheme.key} />

      {/* Grocery photo + walking shoppers ONLY on Dashboard (and Landing/Portal); live R3F 3D on all other pages */}
      {isShopPhotoBackdrop ? (
        <LivingShopBackdrop intensity="dashboard" themeKey={pageTheme.key} />
      ) : (
        <Suspense fallback={<div className="fixed inset-0 z-0 bg-slate-950" />}>
          <ThreeDAmbientBackdrop themeKey={pageTheme.key} />
        </Suspense>
      )}

      {/* Top Glass Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 text-left"
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-950 shadow-lg transition-colors duration-500"
                style={{
                  background: `linear-gradient(135deg, ${pageTheme.accentHex}, ${pageTheme.secondaryHex})`,
                }}
              >
                <Store className="h-5 w-5" />
              </div>
              <div>
                <span className="font-display text-base font-bold tracking-tight text-white">
                  MudiMitra
                </span>
                <p className="text-xs text-slate-400">
                  {activeShop.name} • {activeShop.area}
                </p>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Demo Shop Switcher (Shop A <-> Shop B) */}
            <div className="hidden items-center rounded-xl border border-white/10 bg-slate-900/70 p-1 sm:flex">
              <button
                type="button"
                onClick={() => switchShop('shop-a')}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs font-medium transition-all',
                  activeShopId === 'shop-a'
                    ? 'bg-emerald-500 text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                )}
              >
                Shop A: Rahman
              </button>
              <button
                type="button"
                onClick={() => switchShop('shop-b')}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs font-medium transition-all',
                  activeShopId === 'shop-b'
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                )}
              >
                Shop B: Karim
              </button>
            </div>

            {/* Bangla Voice Trigger */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setVoiceDrawerOpen(true)}
              className={cn(
                'flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-lg transition-colors',
                pageTheme.badgeClass
              )}
            >
              <Mic className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">বাংলা ভয়েস</span>
            </motion.button>

            {/* Separate Shopkeeper Portal Button */}
            <button
              type="button"
              onClick={handleBackToPortal}
              title="Switch Shop in Portal"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Portal</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="relative z-10 mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6">
        {/* Desktop Sidebar */}
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-22 space-y-4 rounded-2xl border border-white/10 bg-slate-950/55 p-3 backdrop-blur-xl">
            <div className={cn('rounded-xl border px-3 py-2.5', pageTheme.badgeClass)}>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="flex items-center gap-2">
                  <Radio className="h-4 w-4 shrink-0 animate-pulse" />
                  Live Shop Network
                </span>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                14 nearby stores connected in Mirpur 10–11.
              </p>
            </div>

            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                        isActive
                          ? `bg-gradient-to-r ${pageTheme.navActiveClass} border shadow-inner`
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      )
                    }
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>

            <div className="border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={handleBackToPortal}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-amber-400/35 hover:text-amber-200"
              >
                <span>Shopkeeper Portal</span>
                <Store className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="fixed inset-x-4 top-18 z-40 rounded-2xl border border-white/15 bg-slate-950/95 p-4 backdrop-blur-2xl lg:hidden"
            >
              <div className="mb-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => switchShop('shop-a')}
                  className={cn(
                    'flex-1 rounded-lg py-1.5 text-xs font-semibold',
                    activeShopId === 'shop-a'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-white/5 text-slate-300'
                  )}
                >
                  Shop A: Rahman
                </button>
                <button
                  type="button"
                  onClick={() => switchShop('shop-b')}
                  className={cn(
                    'flex-1 rounded-lg py-1.5 text-xs font-semibold',
                    activeShopId === 'shop-b'
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-white/5 text-slate-300'
                  )}
                >
                  Shop B: Karim
                </button>
              </div>
              <nav className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium',
                          isActive
                            ? `bg-gradient-to-r ${pageTheme.navActiveClass} border`
                            : 'bg-white/5 text-slate-300'
                        )
                      }
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </NavLink>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Stage with Motion Route Transitions */}
        <main className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global Bangla Voice Assistant Drawer */}
      <BanglaVoiceDrawer />
    </div>
  );
}

import { Suspense, lazy, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Store,
} from 'lucide-react';
import { LivingShopBackdrop } from '../components/layout/LivingShopBackdrop';
import { BorderBeam } from '../components/ui/Effects';
import { useShop } from '../context/ShopContext';
import type { ShopId } from '../data/mockRetailData';
import { PAGE_THEMES } from '../lib/pageThemes';

gsap.registerPlugin(useGSAP);

const Portal3DStorefront = lazy(() =>
  import('../components/three/Portal3DStorefront').then((m) => ({
    default: m.Portal3DStorefront,
  }))
);

export function PortalPage() {
  const portalRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { loginAsShop, shops } = useShop();
  const [selectedShop, setSelectedShop] = useState<ShopId>('shop-a');
  const [phoneInput, setPhoneInput] = useState('+880 1711-248910');

  const theme = PAGE_THEMES.portal;

  useGSAP(
    () => {
      gsap.from('.portal-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
      });
    },
    { scope: portalRef }
  );

  const handleEnterDashboard = () => {
    loginAsShop(selectedShop);
    navigate('/dashboard');
  };

  return (
    <div ref={portalRef} className="relative min-h-screen overflow-hidden text-slate-100">
      {/* Warm Amber & Terracotta Market Blend */}
      <LivingShopBackdrop intensity="hero" themeKey="portal" />

      {/* Top Bar */}
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/60 px-3.5 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:border-amber-400/40 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Overview
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 text-slate-950 shadow-lg shadow-amber-500/25">
            <Store className="h-4.5 w-4.5" />
          </div>
          <span className="font-display text-base font-bold text-white">
            MudiMitra Portal
          </span>
        </div>
      </header>

      {/* Split Portal Stage: 3D Isometric Storefront + Shopkeeper Portal Login */}
      <main className="relative z-20 mx-auto grid min-h-[calc(100vh-92px)] max-w-6xl items-center gap-8 px-4 pb-12 lg:grid-cols-12">
        {/* Left: Interactive 3D Storefront Scene */}
        <div className="portal-reveal hidden lg:col-span-6 lg:block">
          <div className="rounded-3xl border border-amber-400/20 bg-slate-950/55 p-6 backdrop-blur-xl shadow-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-200">
              Interactive 3D Storefront
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-white">
              Your Digital Mudi Dokan Command Center
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Sign in as a local retailer to manage batch inventory, spot expiry risks early,
              and trade surplus stock with nearby shops.
            </p>
            <Suspense
              fallback={
                <div className="flex h-[340px] items-center justify-center text-xs text-slate-400">
                  Loading 3D storefront...
                </div>
              }
            >
              <Portal3DStorefront />
            </Suspense>
          </div>
        </div>

        {/* Right: Shopkeeper Portal Login Card */}
        <div className="portal-reveal lg:col-span-6">
          <div className="relative mx-auto w-full max-w-xl rounded-3xl p-[1px]">
            <BorderBeam
              primaryColor="rgba(245,158,11,0.85)"
              secondaryColor="rgba(251,146,60,0.85)"
            />
            <div className="relative z-10 rounded-3xl border border-white/12 bg-slate-950/75 p-6 backdrop-blur-2xl sm:p-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-200">
                  Shopkeeper Access
                </span>
                <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Shopkeeper Portal
                </h1>
                <p className="mt-1 text-sm text-slate-300">
                  Select your neighbourhood store to open your live command dashboard.
                </p>
              </div>

              {/* Shop Selection Cards */}
              <div className="mt-6 space-y-3">
                {(['shop-a', 'shop-b'] as ShopId[]).map((id) => {
                  const shop = shops[id];
                  const active = selectedShop === id;
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setSelectedShop(id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-amber-400/65 bg-amber-500/15 shadow-lg shadow-amber-950/50'
                          : 'border-white/10 bg-white/5 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-bold text-white">
                              {shop.name}
                            </span>
                            <span className="text-xs font-medium text-amber-300">
                              ({shop.banglaName})
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-300">
                            Owner: {shop.owner}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-400">
                            <MapPin className="h-3 w-3 text-amber-400" />
                            {shop.area}
                          </p>
                        </div>
                        {active && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-amber-400" />
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Phone Input */}
              <div className="mt-5">
                <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <Phone className="h-3.5 w-3.5 text-amber-400" />
                  Shopkeeper Mobile Number
                </label>
                <input
                  type="text"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-slate-900/75 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-400"
                />
              </div>

              {/* Enter Shop Dashboard */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleEnterDashboard}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-5 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/20 transition hover:brightness-110`}
              >
                Enter {shops[selectedShop].name} Dashboard
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Clock,
  Minus,
  Package,
  Plus,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { NumberTicker, SpotlightCard } from '../components/ui/Effects';
import { useShop } from '../context/ShopContext';
import { NEIGHBOURHOOD_PULSE_SIGNALS } from '../data/mockRetailData';
import { PAGE_THEMES } from '../lib/pageThemes';
import { formatBDT } from '../lib/utils';

gsap.registerPlugin(useGSAP);

export function DashboardPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { activeShop, activeShopBatches, recordSale } = useShop();
  const theme = PAGE_THEMES.dashboard;

  useGSAP(
    () => {
      gsap.from('.dash-animate', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: pageRef, dependencies: [activeShop.id] }
  );

  const totalStockValue = activeShopBatches.reduce(
    (sum, b) => sum + b.quantity * b.purchasePrice,
    0
  );
  const highRiskItems = activeShopBatches.filter((b) => b.riskLevel === 'High');
  const nearExpiryItems = activeShopBatches.filter((b) => b.daysUntilExpiry <= 10);

  return (
    <div ref={pageRef} className="space-y-6">
      {/* Header Banner */}
      <div className="dash-animate flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {activeShop.name} Dashboard
            </h1>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-200">
              {activeShop.banglaName}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-300">
            Live inventory health, risk exposure, and neighbourhood signals for{' '}
            <span className="font-medium text-white">{activeShop.area}</span>.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/risk-radar')}
            className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20`}
          >
            Inspect Risk Radar
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>

      {/* 4 Animated KPI Cards */}
      <div className="dash-animate grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Total Stock Value</span>
            <Package className="h-4.5 w-4.5 text-emerald-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-white">
            <NumberTicker value={totalStockValue} prefix="৳" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Across {activeShopBatches.length} active product batches
          </p>
        </SpotlightCard>

        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Today&apos;s Sales</span>
            <TrendingUp className="h-4.5 w-4.5 text-lime-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-white">
            <NumberTicker value={activeShop.todaySalesBdt} prefix="৳" />
          </div>
          <p className="mt-1 text-xs text-emerald-300">
            Updates live as you log counter sales
          </p>
        </SpotlightCard>

        <SpotlightCard
          spotlightColor="rgba(244, 63, 94, 0.16)"
          className="p-5"
          onClick={() => navigate('/risk-radar')}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">High-Risk Batches</span>
            <ShieldAlert className="h-4.5 w-4.5 text-rose-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-rose-300">
            <NumberTicker value={highRiskItems.length} suffix=" Alerts" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Click to view Risk Radar details
          </p>
        </SpotlightCard>

        <SpotlightCard
          spotlightColor="rgba(251, 191, 36, 0.16)"
          className="p-5"
          onClick={() => navigate('/expiry-rescue')}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Losses Prevented</span>
            <Sparkles className="h-4.5 w-4.5 text-amber-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-amber-300">
            <NumberTicker value={activeShop.lossesPreventedBdt} prefix="৳" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Via Rescue promos &amp; Stock Exchange
          </p>
        </SpotlightCard>
      </div>

      {/* Main Two-Column Interactive Workspace */}
      <div className="dash-animate grid gap-6 lg:grid-cols-12">
        {/* Left: Live Counter Quick-Sale & Shelf Stock */}
        <div className="lg:col-span-7">
          <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Quick Counter Sales &amp; Live Shelf Stock
                </h2>
                <p className="text-xs text-slate-400">
                  Test live stock deduction and Today&apos;s Sales counter updates
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/inventory')}
                className="text-xs font-semibold text-emerald-300 hover:underline"
              >
                Full Inventory →
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {activeShopBatches.map((batch) => (
                <motion.div
                  key={batch.id}
                  layout
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-white">
                        {batch.name}
                      </p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          batch.riskLevel === 'High'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                            : batch.riskLevel === 'Medium'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                        }`}
                      >
                        {batch.riskType}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Stock: <span className="font-semibold text-slate-200">{batch.quantity} {batch.unit}</span>{' '}
                      • Price: {formatBDT(batch.sellingPrice)} • Exp: {batch.daysUntilExpiry}d
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => recordSale(batch.id, 1, 'Counter Sale')}
                      disabled={batch.quantity === 0}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-40"
                    >
                      <Minus className="h-3 w-3" />
                      Sell 1
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => recordSale(batch.id, 5, 'Quick Pack')}
                      disabled={batch.quantity < 5}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-40"
                    >
                      <Plus className="h-3 w-3" />
                      5 Sold
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* Right: Priority Risk Alerts + Near-Expiry + Neighbourhood Pulse */}
        <div className="space-y-5 lg:col-span-5">
          {/* High Risk & Near Expiry */}
          <SpotlightCard spotlightColor="rgba(244, 63, 94, 0.15)" className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4.5 w-4.5 text-rose-400" />
                <h2 className="font-display text-base font-bold text-white">
                  Immediate Risk &amp; Expiry Attention
                </h2>
              </div>
              <span className="text-xs text-rose-300 font-semibold">
                {nearExpiryItems.length} expiring soon
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {highRiskItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-rose-400/25 bg-rose-950/25 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{item.name}</span>
                    <span className="text-xs font-bold text-rose-300">
                      Est. Loss {formatBDT(item.estimatedLossBdt)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                    {item.riskReason}
                  </p>
                  <div className="mt-2 flex items-center gap-3 text-[11px]">
                    <span className="inline-flex items-center gap-1 text-amber-300">
                      <Clock className="h-3 w-3" /> {item.daysUntilExpiry}d left
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('/expiry-rescue')}
                      className="font-semibold text-emerald-300 hover:underline"
                    >
                      Open Rescue Plan →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Neighbourhood Demand Pulse */}
          <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-4.5 w-4.5 text-emerald-400" />
                <h2 className="font-display text-base font-bold text-white">
                  Neighbourhood Demand Pulse
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/stock-exchange')}
                className="text-xs font-semibold text-emerald-300 hover:underline"
              >
                Exchange →
              </button>
            </div>

            <div className="mt-3 space-y-2.5">
              {NEIGHBOURHOOD_PULSE_SIGNALS.map((sig) => (
                <div
                  key={sig.id}
                  className="rounded-xl border border-white/10 bg-slate-900/60 p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">
                      {sig.product}
                    </span>
                    <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                      {sig.trend}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">{sig.note}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
}


import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Clock,
  Minus,
  Package,
  PackagePlus,
  Plus,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  BorderBeam,
  LiveTickerBar,
  NumberTicker,
  SpotlightCard,
} from '../components/ui/Effects';
import { useShop } from '../context/ShopContext';
import { NEIGHBOURHOOD_PULSE_SIGNALS } from '../data/mockRetailData';
import { PAGE_THEMES } from '../lib/pageThemes';
import { formatBDT } from '../lib/utils';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ShelfTab = 'All' | 'High' | 'Healthy';

export function DashboardPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const {
    activeShop,
    activeShopBatches,
    recordSale,
    restockBatch,
    applyRescueDiscount,
  } = useShop();
  const [shelfTab, setShelfTab] = useState<ShelfTab>('All');
  const theme = PAGE_THEMES.dashboard;

  useGSAP(
    () => {
      gsap.from('.dash-animate', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });

      // Scroll-scrubbed 3D perspective unfold on stacked sections as user scrolls down
      gsap.utils.toArray<HTMLElement>('.dash-scroll-section').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 45, scale: 0.95, rotateX: 6, opacity: 0.55 },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              end: 'top 55%',
              scrub: 0.65,
            },
          }
        );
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

  const filteredShelf = activeShopBatches.filter((b) => {
    if (shelfTab === 'All') return true;
    if (shelfTab === 'High') return b.riskLevel === 'High';
    return b.riskLevel === 'Low';
  });

  const tickerItems = [
    `${activeShop.name}: Live Counter Active (${formatBDT(activeShop.todaySalesBdt)} today)`,
    `Mirpur 10–11 Pulse: Drinking Water demand +18% across 14 shops`,
    `${highRiskItems.length} priority batch alerts flagged by Risk Radar`,
    `Surplus Match: Maggi Noodles (15 packs) available 0.6 km away`,
    `Losses Prevented so far: ${formatBDT(activeShop.lossesPreventedBdt)}`,
  ];

  return (
    <div ref={pageRef} className="space-y-6 pb-8">
      {/* 1. Header + Live Marquee Strip */}
      <div className="dash-animate space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {activeShop.name} Dashboard
              </h1>
              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-emerald-200">
                {activeShop.banglaName}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-200/90">
              Live inventory health, counter actions, risk exposure &amp; neighbourhood updates for{' '}
              <span className="font-semibold text-white">{activeShop.area}</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/risk-radar')}
              className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/25`}
            >
              Inspect Risk Radar
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>

        <LiveTickerBar items={tickerItems} />
      </div>

      {/* 2. KPI Summary Cards (With 3D Magnetic Tilt + Spotlight Glow) */}
      <div className="dash-animate grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SpotlightCard enableTilt spotlightColor={theme.spotlightRgba} className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Total Stock Value</span>
            <Package className="h-4.5 w-4.5 text-emerald-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-white">
            <NumberTicker value={totalStockValue} prefix="৳" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {activeShopBatches.length} active batches tracked
          </p>
        </SpotlightCard>

        <SpotlightCard enableTilt spotlightColor={theme.spotlightRgba} className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Today&apos;s Sales</span>
            <TrendingUp className="h-4.5 w-4.5 text-lime-400" />
          </div>
          <div className="mt-3 font-display text-2xl font-bold text-white">
            <NumberTicker value={activeShop.todaySalesBdt} prefix="৳" />
          </div>
          <p className="mt-1 text-xs text-emerald-300">
            Updates live on every counter tap
          </p>
        </SpotlightCard>

        <SpotlightCard
          enableTilt
          spotlightColor="rgba(244, 63, 94, 0.22)"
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
            Click to open Risk Radar →
          </p>
        </SpotlightCard>

        <SpotlightCard
          enableTilt
          spotlightColor="rgba(251, 191, 36, 0.22)"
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
            Saved via Rescue &amp; Exchange →
          </p>
        </SpotlightCard>
      </div>

      {/* 3. CARD SECTION 1 (Full-Width Stacked): Quick Counter Sales & Live Shelf Stock */}
      <div className="dash-scroll-section relative rounded-2xl p-[1px]" style={{ perspective: 1000 }}>
        <BorderBeam />
        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Quick Counter Sales &amp; Live Shelf Stock
              </h2>
              <p className="text-xs text-slate-400">
                Tap <strong className="text-emerald-300">Sell 1</strong>,{' '}
                <strong className="text-slate-200">5 Sold</strong>, or{' '}
                <strong className="text-amber-300">+10 Restock</strong> to watch stock bars &amp; sales update live
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-xl border border-white/10 bg-slate-900/75 p-1 text-xs">
                {(['All', 'High', 'Healthy'] as ShelfTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setShelfTab(tab)}
                    className={`rounded-lg px-3 py-1 font-semibold transition ${
                      shelfTab === tab
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab === 'High' ? 'High Risk' : tab}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigate('/inventory')}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-white/10"
              >
                Full Inventory →
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {filteredShelf.map((batch) => {
              const fillPct = Math.min(100, Math.round((batch.quantity / 45) * 100));
              return (
                <motion.div
                  key={batch.id}
                  layout
                  whileHover={{ scale: 1.01 }}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-slate-900/65 p-4 transition hover:border-emerald-400/35"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-white">{batch.name}</p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {batch.category} • Price {formatBDT(batch.sellingPrice)} •{' '}
                          <span
                            className={
                              batch.daysUntilExpiry <= 7 ? 'font-semibold text-rose-300' : ''
                            }
                          >
                            {batch.daysUntilExpiry <= 0
                              ? `EXPIRED (${Math.abs(batch.daysUntilExpiry)}d ago)`
                              : `Exp: ${batch.daysUntilExpiry}d left`}
                          </span>
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          batch.riskLevel === 'High'
                            ? 'bg-rose-500/20 text-rose-200 border border-rose-400/35'
                            : batch.riskLevel === 'Medium'
                            ? 'bg-amber-500/20 text-amber-200 border border-amber-400/35'
                            : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/35'
                        }`}
                      >
                        {batch.riskType}
                      </span>
                    </div>

                    {/* Live Stock Bar */}
                    <div className="mt-3">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Shelf Quantity</span>
                        <span className="font-bold text-white">
                          {batch.quantity} {batch.unit}
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <motion.div
                          animate={{ width: `${fillPct}%` }}
                          transition={{ duration: 0.4 }}
                          className={`h-full rounded-full ${
                            batch.quantity <= 8
                              ? 'bg-rose-400'
                              : batch.riskLevel === 'High'
                              ? 'bg-amber-400'
                              : 'bg-emerald-400'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Interactive Counter Actions */}
                  {batch.daysUntilExpiry <= 0 ? (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-400/35 bg-rose-950/35 px-3 py-2 text-xs">
                      <span className="font-bold text-rose-200">
                        Safety Lock: Expired Batch
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('/expiry-rescue')}
                        className="font-semibold text-amber-300 hover:underline"
                      >
                        Return / Write-Off →
                      </button>
                    </div>
                  ) : (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => recordSale(batch.id, 1, 'Counter Sale')}
                      disabled={batch.quantity === 0}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-40"
                    >
                      <Minus className="h-3 w-3" />
                      Sell 1
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => recordSale(batch.id, 5, 'Quick Pack')}
                      disabled={batch.quantity < 5}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-40"
                    >
                      <Plus className="h-3 w-3" />
                      5 Sold
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => restockBatch(batch.id, 10)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-amber-400/35 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
                    >
                      <PackagePlus className="h-3.5 w-3.5" />
                      +10
                    </motion.button>
                  </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </SpotlightCard>
      </div>

      {/* 4. CARD SECTION 2 (Stacked Below): Immediate Risk & Expiry Attention */}
      <div className="dash-scroll-section" style={{ perspective: 1000 }}>
      <SpotlightCard
        spotlightColor="rgba(244, 63, 94, 0.16)"
        className="p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Immediate Risk &amp; Expiry Attention
              </h2>
              <p className="text-xs text-slate-400">
                {nearExpiryItems.length} near-expiry items flagged — rescue directly or inspect full Risk Radar
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/expiry-rescue')}
            className="rounded-xl border border-rose-400/35 bg-rose-500/15 px-3.5 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/25"
          >
            All Rescue Plans →
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {highRiskItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between rounded-2xl border border-rose-400/30 bg-rose-950/25 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-rose-500/25 px-2 py-0.5 text-[10px] font-bold text-rose-200">
                    {item.riskType} • Score {item.riskScore}
                  </span>
                  <span className="text-xs font-bold text-rose-300">
                    Loss {formatBDT(item.estimatedLossBdt)}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-sm font-bold text-white">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {item.riskReason}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                  <Clock className="h-3.5 w-3.5" />{' '}
                  {item.daysUntilExpiry <= 0
                    ? `Expired ${Math.abs(item.daysUntilExpiry)}d ago`
                    : `${item.daysUntilExpiry}d left`}
                </span>
                {item.daysUntilExpiry <= 0 ? (
                  <button
                    type="button"
                    onClick={() => navigate('/expiry-rescue')}
                    className="rounded-lg bg-rose-500/25 px-3 py-1 text-[11px] font-bold text-rose-200 hover:bg-rose-500/35"
                  >
                    Quarantine / Return →
                  </button>
                ) : item.recommendedDiscountPct && !item.rescuedDiscountApplied ? (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() =>
                      applyRescueDiscount(item.id, item.recommendedDiscountPct!)
                    }
                    className="rounded-lg bg-emerald-400 px-3 py-1 text-[11px] font-bold text-slate-950 hover:brightness-110"
                  >
                    Quick {item.recommendedDiscountPct}% Rescue
                  </motion.button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('/risk-radar')}
                    className="text-xs font-semibold text-emerald-300 hover:underline"
                  >
                    Inspect →
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </SpotlightCard>
      </div>

      {/* 5. CARD SECTION 3 (Stacked Below): Neighbourhood Demand Pulse & Quick Feature Jump */}
      <div className="dash-scroll-section" style={{ perspective: 1000 }}>
      <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Neighbourhood Demand Pulse &amp; Quick Tools
              </h2>
              <p className="text-xs text-slate-400">
                Real-time local cluster insights across 14 nearby mudi dokans
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/stock-exchange')}
            className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25"
          >
            Open Stock Exchange →
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {NEIGHBOURHOOD_PULSE_SIGNALS.map((sig) => (
            <div
              key={sig.id}
              className="rounded-2xl border border-white/10 bg-slate-900/65 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">{sig.product}</span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  {sig.trend}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-300">{sig.note}</p>
              <p className="mt-1 text-[11px] text-slate-400">{sig.area}</p>
            </div>
          ))}
        </div>

        {/* Interactive Feature Quick-Action Bar */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => navigate('/stock-exchange')}
            className="flex items-center justify-between rounded-xl border border-sky-400/25 bg-sky-500/10 px-4 py-3 text-xs font-semibold text-sky-200 transition hover:bg-sky-500/20"
          >
            <span className="flex items-center gap-2">
              <ArrowLeftRight className="h-4 w-4" />
              Trade Surplus Stock
            </span>
            <span>→</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/forecast')}
            className="flex items-center justify-between rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20"
          >
            <span className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              7-Day Demand Forecast
            </span>
            <span>→</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/customer')}
            className="flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              View Customer Deals
            </span>
            <span>→</span>
          </button>
        </div>
      </SpotlightCard>
      </div>
    </div>
  );
}

import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertOctagon,
  ArrowRight,
  Clock,
  Info,
  ShieldAlert,
  TrendingDown,
  X,
} from 'lucide-react';
import { NumberTicker, SpotlightCard } from '../components/ui/Effects';
import { useShop } from '../context/ShopContext';
import type { ProductBatch } from '../data/mockRetailData';
import { PAGE_THEMES } from '../lib/pageThemes';
import { formatBDT } from '../lib/utils';

gsap.registerPlugin(useGSAP);

type RiskFilter = 'All' | 'High' | 'Expiry' | 'Stockout' | 'Overstock';

export function RiskRadarPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { activeShop, activeShopBatches } = useShop();
  const [filter, setFilter] = useState<RiskFilter>('All');
  const [selectedBatch, setSelectedBatch] = useState<ProductBatch | null>(null);

  const theme = PAGE_THEMES.risk;

  useGSAP(
    () => {
      gsap.from('.radar-card', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: pageRef, dependencies: [activeShop.id, filter] }
  );

  const filteredBatches = activeShopBatches.filter((b) => {
    if (filter === 'All') return true;
    if (filter === 'High') return b.riskLevel === 'High';
    return b.riskType === filter;
  });

  const totalExposedLoss = activeShopBatches.reduce(
    (sum, b) => sum + b.estimatedLossBdt,
    0
  );
  const highRiskCount = activeShopBatches.filter((b) => b.riskLevel === 'High').length;

  return (
    <div ref={pageRef} className="space-y-6">
      {/* Header */}
      <div className="radar-card flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/35 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-200">
            <ShieldAlert className="h-3.5 w-3.5 animate-pulse" />
            Proactive Financial Risk Intelligence
          </div>
          <h1 className="mt-2.5 font-display text-2xl font-bold text-white sm:text-3xl">
            AI Retail Risk Radar — {activeShop.name}
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Move your cursor to interact with the 3D radar field. Click any product to inspect its explainable risk breakdown.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/expiry-rescue')}
          className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-rose-500/20`}
        >
          Open Expiry Rescue Engine
          <ArrowRight className="h-3.5 w-3.5" />
        </motion.button>
      </div>

      {/* Summary Strip */}
      <div className="radar-card grid gap-4 sm:grid-cols-3">
        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">
              Total Financial Risk Exposure
            </span>
            <TrendingDown className="h-4.5 w-4.5 text-rose-400" />
          </div>
          <div className="mt-2.5 font-display text-2xl font-bold text-rose-300">
            <NumberTicker value={totalExposedLoss} prefix="৳" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Projected loss if no action is taken
          </p>
        </SpotlightCard>

        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">
              Critical High-Risk SKUs
            </span>
            <AlertOctagon className="h-4.5 w-4.5 text-amber-400" />
          </div>
          <div className="mt-2.5 font-display text-2xl font-bold text-amber-300">
            <NumberTicker value={highRiskCount} suffix=" Items" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Scored ≥ 75/100 on velocity &amp; expiry gap
          </p>
        </SpotlightCard>

        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">
              Monitoring Signals
            </span>
            <Clock className="h-4.5 w-4.5 text-rose-300" />
          </div>
          <div className="mt-2.5 font-display text-2xl font-bold text-white">
            4 Active Vectors
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Stockout • Overstock • Expiry • Price Anomaly
          </p>
        </SpotlightCard>
      </div>

      {/* Filter Pills */}
      <div className="radar-card flex flex-wrap gap-2">
        {(['All', 'High', 'Expiry', 'Stockout', 'Overstock'] as RiskFilter[]).map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                filter === tab
                  ? 'border-rose-400/60 bg-rose-500/20 text-rose-200 shadow-lg shadow-rose-950/50'
                  : 'border-white/10 bg-slate-900/50 text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {tab === 'All' ? 'All Signals' : `${tab} Risk`}
            </button>
          )
        )}
      </div>

      {/* Explainable Risk Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredBatches.map((batch) => {
          const isHigh = batch.riskLevel === 'High';
          const isMed = batch.riskLevel === 'Medium';
          return (
            <SpotlightCard
              key={batch.id}
              spotlightColor={
                isHigh ? 'rgba(244, 63, 94, 0.22)' : 'rgba(245, 158, 11, 0.16)'
              }
              onClick={() => setSelectedBatch(batch)}
              className={`radar-card p-5 ${
                isHigh ? 'border-rose-500/35' : isMed ? 'border-amber-500/25' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        isHigh
                          ? 'bg-rose-500/25 text-rose-200 border border-rose-400/40'
                          : isMed
                          ? 'bg-amber-500/20 text-amber-200 border border-amber-400/35'
                          : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/35'
                      }`}
                    >
                      {batch.riskLevel} • {batch.riskType}
                    </span>
                    <span className="text-[11px] text-slate-400">#{batch.id}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {batch.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {batch.quantity} {batch.unit} in stock • Velocity:{' '}
                    {batch.dailySalesVelocity}/day • Exp: {batch.daysUntilExpiry}d
                  </p>
                </div>

                <div className="text-right">
                  <div
                    className={`font-display text-2xl font-bold ${
                      isHigh
                        ? 'text-rose-300'
                        : isMed
                        ? 'text-amber-300'
                        : 'text-emerald-300'
                    }`}
                  >
                    {batch.riskScore}
                    <span className="text-xs text-slate-400">/100</span>
                  </div>
                  <p className="text-[11px] font-semibold text-rose-300">
                    Est. Loss: {formatBDT(batch.estimatedLossBdt)}
                  </p>
                </div>
              </div>

              {/* Animated Risk Bar */}
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${batch.riskScore}%` }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className={`h-full rounded-full ${
                    isHigh
                      ? 'bg-gradient-to-r from-amber-400 to-rose-500'
                      : isMed
                      ? 'bg-gradient-to-r from-yellow-400 to-amber-500'
                      : 'bg-gradient-to-r from-emerald-400 to-teal-400'
                  }`}
                />
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                {batch.riskReason}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <Info className="h-3.5 w-3.5 text-rose-300" />
                  Click to inspect risk formula
                </span>
                <span className="font-semibold text-amber-300">
                  View Action →
                </span>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Explain Risk Modal / Drawer */}
      <AnimatePresence>
        {selectedBatch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBatch(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              data-lenis-prevent
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-rose-400/35 bg-slate-950/90 p-6 backdrop-blur-2xl shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="rounded-full border border-rose-400/35 bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-bold text-rose-200">
                    Explainable Risk Breakdown
                  </span>
                  <h2 className="mt-2 font-display text-xl font-bold text-white">
                    {selectedBatch.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBatch(null)}
                  className="rounded-lg bg-white/5 p-1.5 text-slate-300 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Current Stock</span>
                  <span className="font-semibold text-white">
                    {selectedBatch.quantity} {selectedBatch.unit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Avg. Daily Sales Speed</span>
                  <span className="font-semibold text-white">
                    {selectedBatch.dailySalesVelocity} {selectedBatch.unit}/day
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Projected Sales Before Expiry</span>
                  <span className="font-semibold text-amber-300">
                    ~{Math.round(selectedBatch.dailySalesVelocity * selectedBatch.daysUntilExpiry)}{' '}
                    {selectedBatch.unit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Estimated Financial Exposure</span>
                  <span className="font-bold text-rose-300">
                    {formatBDT(selectedBatch.estimatedLossBdt)}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-300">
                <strong className="text-white">Why flagged:</strong> {selectedBatch.riskReason}
              </p>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBatch(null)}
                  className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBatch(null);
                    navigate('/expiry-rescue');
                  }}
                  className={`rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2 text-xs font-bold text-slate-950`}
                >
                  Go to Rescue Engine →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

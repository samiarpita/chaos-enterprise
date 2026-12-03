import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Percent,
  Repeat,
  RotateCcw,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  TimerReset,
  Trash2,
} from 'lucide-react';
import { NumberTicker, SpotlightCard } from '../components/ui/Effects';
import { useShop } from '../context/ShopContext';
import { PAGE_THEMES } from '../lib/pageThemes';
import { formatBDT } from '../lib/utils';

gsap.registerPlugin(useGSAP);

type RescueStrategy = 'discount' | 'bundle' | 'transfer';

export function ExpiryRescuePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const {
    activeShop,
    activeShopBatches,
    applyRescueDiscount,
    claimExpiredReturn,
    writeOffExpired,
  } = useShop();
  const theme = PAGE_THEMES.rescue;

  const [strategyByBatch, setStrategyByBatch] = useState<Record<string, RescueStrategy>>({});
  const [discountByBatch, setDiscountByBatch] = useState<Record<string, number>>({});

  useGSAP(
    () => {
      gsap.from('.rescue-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: pageRef, dependencies: [activeShop.id] }
  );

  const rescueCandidates = activeShopBatches.filter(
    (b) =>
      b.daysUntilExpiry > 0 &&
      (b.daysUntilExpiry <= 45 || b.riskType === 'Expiry' || b.riskType === 'Overstock')
  );

  const expiredQuarantined = activeShopBatches.filter((b) => b.daysUntilExpiry <= 0);

  const totalPotentialRecovery = rescueCandidates.reduce(
    (sum, b) => sum + Math.round(b.estimatedLossBdt * 0.72),
    0
  );

  return (
    <div ref={pageRef} className="space-y-6">
      {/* Header */}
      <div className="rescue-reveal flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <motion.div
            animate={{ rotate: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-teal-400/35 bg-gradient-to-br from-teal-500/25 to-lime-500/20 text-lime-300 shadow-lg shadow-teal-500/15 sm:flex"
          >
            <TimerReset className="h-6 w-6" />
          </motion.div>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/35 bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-200">
              <Sparkles className="h-3.5 w-3.5 text-lime-300" />
              Preventive Action Engine
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Dynamic Expiry &amp; Dead-Stock Rescue
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Don&apos;t just alert—simulate discounts, combos, or transfers to rescue shelf capital before expiry.
            </p>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/stock-exchange')}
          className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-teal-500/20`}
        >
          Transfer via Stock Exchange
          <ArrowRight className="h-3.5 w-3.5" />
        </motion.button>
      </div>

      {/* KPI Strip */}
      <div className="rescue-reveal grid gap-4 sm:grid-cols-3">
        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <span className="text-xs font-medium text-slate-300">
            Eligible Batches for Rescue
          </span>
          <div className="mt-2 font-display text-2xl font-bold text-white">
            <NumberTicker value={rescueCandidates.length} suffix=" Batches" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Active items approaching expiry or overstocked
          </p>
        </SpotlightCard>

        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <span className="text-xs font-medium text-slate-300">
            Recoverable Value Estimate
          </span>
          <div className="mt-2 font-display text-2xl font-bold text-lime-300">
            <NumberTicker value={totalPotentialRecovery} prefix="৳" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Projected cash saved with rescue actions
          </p>
        </SpotlightCard>

        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <span className="text-xs font-medium text-slate-300">
            Total Saved So Far ({activeShop.name})
          </span>
          <div className="mt-2 font-display text-2xl font-bold text-teal-300">
            <NumberTicker value={activeShop.lossesPreventedBdt} prefix="৳" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Shopkeeper retains 100% final approval control
          </p>
        </SpotlightCard>
      </div>

      {/* Interactive Rescue Cards */}
      <div className="space-y-4">
        {rescueCandidates.map((batch) => {
          const strategy = strategyByBatch[batch.id] ?? 'discount';
          const discount = discountByBatch[batch.id] ?? batch.recommendedDiscountPct ?? 10;
          const discountedPrice = Math.round(batch.sellingPrice * (1 - discount / 100));
          const estRecovered = Math.round(batch.estimatedLossBdt * (strategy === 'transfer' ? 0.9 : 0.72));
          const alreadyApplied = Boolean(batch.rescuedDiscountApplied);

          return (
            <SpotlightCard
              key={batch.id}
              spotlightColor={theme.spotlightRgba}
              className="rescue-reveal p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-teal-400/35 bg-teal-500/15 px-2.5 py-0.5 text-[10px] font-bold text-teal-200">
                      {batch.daysUntilExpiry} days to expiry
                    </span>
                    {alreadyApplied && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-lime-400/40 bg-lime-500/20 px-2.5 py-0.5 text-[10px] font-bold text-lime-200">
                        <CheckCircle2 className="h-3 w-3" />
                        {batch.rescuedDiscountApplied}% Rescue Active
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-white">
                    {batch.name}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {batch.quantity} {batch.unit} • Normal Price: {formatBDT(batch.sellingPrice)} • Exposed Loss:{' '}
                    <span className="font-semibold text-rose-300">
                      {formatBDT(batch.estimatedLossBdt)}
                    </span>
                  </p>
                </div>

                {/* Motion Shared-Element Strategy Switcher */}
                <div className="flex rounded-xl border border-white/10 bg-slate-900/75 p-1">
                  {[
                    { id: 'discount', label: 'Markdown', icon: Percent },
                    { id: 'bundle', label: 'Combo Bundle', icon: ShoppingBag },
                    { id: 'transfer', label: 'Shop Transfer', icon: Repeat },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = strategy === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() =>
                          setStrategyByBatch((prev) => ({
                            ...prev,
                            [batch.id]: tab.id as RescueStrategy,
                          }))
                        }
                        className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId={`rescue-tab-${batch.id}`}
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-teal-400 to-lime-400"
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                          <Icon className="h-3.5 w-3.5" />
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Strategy Body */}
              <div className="mt-5 grid items-center gap-5 rounded-2xl border border-white/10 bg-slate-900/65 p-4 md:grid-cols-12">
                {strategy === 'discount' && (
                  <>
                    <div className="space-y-2 md:col-span-7">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-300">
                          Recommended Clearance Discount
                        </span>
                        <span className="font-bold text-lime-300">
                          {discount}% OFF → New Price {formatBDT(discountedPrice)}/{batch.unit}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={30}
                        step={1}
                        value={discount}
                        onChange={(e) =>
                          setDiscountByBatch((prev) => ({
                            ...prev,
                            [batch.id]: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-teal-400"
                      />
                      <p className="text-[11px] text-slate-400">
                        Boosts estimated sell-through velocity by ~{Math.round(discount * 2.4)}% before expiry.
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3 md:col-span-5 md:justify-end">
                      <div className="text-right">
                        <p className="text-[11px] text-slate-400">Projected Recovery</p>
                        <p className="font-display text-lg font-bold text-lime-300">
                          +{formatBDT(estRecovered)}
                        </p>
                      </div>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        disabled={alreadyApplied}
                        onClick={() => applyRescueDiscount(batch.id, discount)}
                        className={`rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg disabled:opacity-45`}
                      >
                        {alreadyApplied ? 'Promo Applied' : 'Apply Rescue Promo'}
                      </motion.button>
                    </div>
                  </>
                )}

                {strategy === 'bundle' && (
                  <>
                    <div className="space-y-1 md:col-span-8">
                      <p className="text-sm font-semibold text-white">
                        Suggested Bundle: Pair {batch.name} with Tea / Soft Drinks
                      </p>
                      <p className="text-xs text-slate-300">
                        Offer a &quot;Family Evening Combo&quot; at 8% combined savings to move older batches first without deep price cuts.
                      </p>
                    </div>
                    <div className="flex justify-end md:col-span-4">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        disabled={alreadyApplied}
                        onClick={() => applyRescueDiscount(batch.id, 8)}
                        className={`rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 disabled:opacity-45`}
                      >
                        {alreadyApplied ? 'Bundle Active' : 'Activate Combo'}
                      </motion.button>
                    </div>
                  </>
                )}

                {strategy === 'transfer' && (
                  <>
                    <div className="space-y-1 md:col-span-8">
                      <p className="text-sm font-semibold text-white">
                        Eligible for Neighbourhood Stock Exchange
                      </p>
                      <p className="text-xs text-slate-300">
                        Nearby stores within 0.6 km show higher demand for {batch.category}. Transferring preserves ~90% wholesale value.
                      </p>
                    </div>
                    <div className="flex justify-end md:col-span-4">
                      <button
                        type="button"
                        onClick={() => navigate('/stock-exchange')}
                        className="rounded-xl border border-teal-400/40 bg-teal-500/20 px-4 py-2.5 text-xs font-bold text-teal-200 hover:bg-teal-500/30"
                      >
                        List on Exchange →
                      </button>
                    </div>
                  </>
                )}
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Already Expired — Quarantine & Distributor Return / Write-Off */}
      {expiredQuarantined.length > 0 && (
        <SpotlightCard
          spotlightColor="rgba(244, 63, 94, 0.2)"
          className="rescue-reveal border-rose-500/40 bg-rose-950/20 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-400/40 bg-rose-500/20 text-rose-300">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Already Expired — Quarantine &amp; Supplier Recovery
                </h2>
                <p className="text-xs text-rose-200/85">
                  Food Safety Lock: Expired batches cannot be discounted or transferred. Claim a distributor return or write off safely.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/40 bg-rose-500/20 px-3 py-1 text-[11px] font-bold text-rose-200">
              <Lock className="h-3 w-3" />
              Sale &amp; Exchange Locked
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {expiredQuarantined.map((batch) => {
              const isClaimed = batch.expiredStatus === 'ReturnClaimed';
              const isWrittenOff = batch.expiredStatus === 'WrittenOff';
              const isHandled = isClaimed || isWrittenOff;
              const estCredit = Math.round(batch.quantity * batch.purchasePrice * 0.7);

              return (
                <div
                  key={batch.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-rose-400/25 bg-slate-950/75 p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-rose-500/25 px-2.5 py-0.5 text-[10px] font-bold text-rose-200">
                        EXPIRED ({Math.abs(batch.daysUntilExpiry)}d ago)
                      </span>
                      <span className="text-xs text-slate-400">
                        Supplier: <strong className="text-slate-200">{batch.supplier}</strong>
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold text-white">
                      {batch.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {isHandled ? (
                        <span className="font-semibold text-emerald-300">
                          {isClaimed
                            ? 'Return Claim Slip sent to distributor — shelf stock cleared.'
                            : 'Safely written off — next reorder quantity automatically reduced.'}
                        </span>
                      ) : (
                        <>
                          Quarantined Qty:{' '}
                          <strong className="text-white">
                            {batch.quantity} {batch.unit}
                          </strong>{' '}
                          • Cost Loss: <strong className="text-rose-300">{formatBDT(batch.estimatedLossBdt)}</strong>{' '}
                          • Est. 70% Distributor Credit: <strong className="text-amber-300">{formatBDT(estCredit)}</strong>
                        </>
                      )}
                    </p>
                  </div>

                  {!isHandled ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => claimExpiredReturn(batch.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-lg hover:brightness-110"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Claim Supplier Return
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => writeOffExpired(batch.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/25"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Write-Off Stock
                      </motion.button>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-200">
                      <CheckCircle2 className="h-4 w-4" />
                      {isClaimed ? 'Return Claimed' : 'Written Off'}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </SpotlightCard>
      )}
    </div>
  );
}

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowLeftRight,
  CheckCircle2,
  Lock,
  MapPin,
  PlusCircle,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { NumberTicker, SpotlightCard } from '../components/ui/Effects';
import { useShop } from '../context/ShopContext';
import { NEIGHBOURHOOD_PULSE_SIGNALS } from '../data/mockRetailData';
import { PAGE_THEMES } from '../lib/pageThemes';
import { formatBDT } from '../lib/utils';

gsap.registerPlugin(useGSAP);

export function StockExchangePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const {
    activeShop,
    activeShopId,
    shops,
    activeShopBatches,
    exchangeOffers,
    switchShop,
    acceptExchangeOffer,
    createExchangeOffer,
  } = useShop();

  const theme = PAGE_THEMES.exchange;
  const partnerShop = shops[activeShopId === 'shop-a' ? 'shop-b' : 'shop-a'];

  const [selectedBatchId, setSelectedBatchId] = useState(
    activeShopBatches[0]?.id ?? ''
  );
  const [listQty, setListQty] = useState(10);

  useGSAP(
    () => {
      gsap.from('.exchange-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: pageRef, dependencies: [activeShopId] }
  );

  const selectedBatch =
    activeShopBatches.find((b) => b.id === selectedBatchId) ?? activeShopBatches[0];

  const incomingOffers = exchangeOffers.filter((o) => o.toShopId === activeShopId);
  const outgoingOffers = exchangeOffers.filter((o) => o.fromShopId === activeShopId);
  const completedCount = exchangeOffers.filter((o) => o.status === 'Completed').length;

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBatch) return;
    const safeQty = Math.min(selectedBatch.quantity, Math.max(1, listQty));
    const discountedWholesale = Math.max(1, Math.round(selectedBatch.purchasePrice * 0.96));
    createExchangeOffer(selectedBatch.id, safeQty, discountedWholesale);
  };

  return (
    <div ref={pageRef} className="space-y-6">
      {/* Header */}
      <div className="exchange-reveal flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-200">
            <ArrowLeftRight className="h-3.5 w-3.5 text-sky-300" />
            Hyperlocal Surplus Redistribution
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Neighbourhood Stock Exchange
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Balance surplus and shortage across nearby shops. Toggle between Shop A and Shop B to test live transfers.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => switchShop(activeShopId === 'shop-a' ? 'shop-b' : 'shop-a')}
          className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-sky-500/20`}
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          Switch View to {partnerShop.name}
        </motion.button>
      </div>

      {/* Live Network Bridge Visualizer */}
      <SpotlightCard spotlightColor={theme.spotlightRgba} className="exchange-reveal p-5 sm:p-6">
        <div className="grid items-center gap-4 md:grid-cols-11">
          {/* Active Shop Node */}
          <div className="rounded-2xl border border-sky-400/35 bg-slate-900/70 p-4 md:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                <Store className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  Active View
                </p>
                <p className="font-display text-base font-bold text-white">
                  {activeShop.name}
                </p>
              </div>
            </div>
            <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-400">
              <MapPin className="h-3 w-3 text-sky-400" />
              {activeShop.area}
            </p>
          </div>

          {/* Animated Connection Bridge */}
          <div className="flex flex-col items-center justify-center gap-2 md:col-span-3">
            <div className="relative flex w-full items-center justify-center">
              <div className="h-[2px] w-full bg-gradient-to-r from-sky-400/30 via-indigo-400 to-sky-400/30" />
              <motion.div
                animate={{ x: [-36, 36, -36] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute flex h-7 w-7 items-center justify-center rounded-full border border-sky-300/60 bg-sky-500/30 text-sky-100 backdrop-blur-md"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
              </motion.div>
            </div>
            <span className="rounded-full border border-white/10 bg-slate-900/75 px-2.5 py-0.5 text-[10px] font-semibold text-slate-300">
              0.6 km apart • <NumberTicker value={completedCount} suffix=" Deals Done" />
            </span>
          </div>

          {/* Partner Shop Node */}
          <div className="rounded-2xl border border-indigo-400/30 bg-slate-900/70 p-4 md:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                <Store className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                  Nearby Partner
                </p>
                <p className="font-display text-base font-bold text-white">
                  {partnerShop.name}
                </p>
              </div>
            </div>
            <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-400">
              <MapPin className="h-3 w-3 text-indigo-400" />
              {partnerShop.area}
            </p>
          </div>
        </div>
      </SpotlightCard>

      {/* Main Split: Incoming & Outgoing Offers vs List New Surplus */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Incoming Offers for Active Shop */}
        <div className="space-y-4 lg:col-span-7">
          <SpotlightCard spotlightColor={theme.spotlightRgba} className="exchange-reveal p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-white">
                Incoming Surplus Offers for {activeShop.name}
              </h2>
              <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-200">
                {incomingOffers.length} Offers
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {incomingOffers.map((offer) => {
                const isDone = offer.status === 'Completed';
                const savingsPerUnit = Math.max(
                  0,
                  offer.normalWholesalePrice - offer.offerPricePerUnit
                );

                return (
                  <motion.div
                    key={offer.id}
                    layout
                    className={`rounded-2xl border p-4 transition ${
                      isDone
                        ? 'border-emerald-400/35 bg-emerald-950/25'
                        : 'border-white/12 bg-slate-900/65'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-sky-300">
                            From {offer.fromShopName}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            • {offer.distanceKm} km away
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            <ShieldCheck className="h-3 w-3" />
                            Safe ({offer.daysUntilExpiry}d expiry left)
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-display text-base font-bold text-white">
                          {offer.productName}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-300">
                          Qty: <strong className="text-white">{offer.quantity} {offer.unit}</strong>{' '}
                          • Transfer Rate: <strong className="text-sky-300">{formatBDT(offer.offerPricePerUnit)}/{offer.unit}</strong>{' '}
                          <span className="text-slate-400">
                            (Save {formatBDT(savingsPerUnit)} vs normal wholesale)
                          </span>
                        </p>
                      </div>

                      {isDone ? (
                        <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-3.5 py-2 text-xs font-bold text-emerald-200">
                          <CheckCircle2 className="h-4 w-4" />
                          Transfer Completed
                        </span>
                      ) : (
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => acceptExchangeOffer(offer.id)}
                          className={`rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2 text-xs font-bold text-slate-950 shadow-lg`}
                        >
                          Confirm &amp; Accept Transfer
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </SpotlightCard>

          {/* Outgoing Offers Listed by Active Shop */}
          <SpotlightCard spotlightColor={theme.spotlightRgba} className="exchange-reveal p-5">
            <h2 className="font-display text-base font-bold text-white">
              Your Outgoing Surplus Listings ({outgoingOffers.length})
            </h2>
            <div className="mt-3 space-y-2.5">
              {outgoingOffers.map((offer) => (
                <div
                  key={offer.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-white">
                      {offer.productName} ({offer.quantity} {offer.unit})
                    </p>
                    <p className="text-slate-400">
                      Offered at {formatBDT(offer.offerPricePerUnit)}/{offer.unit} to{' '}
                      {shops[offer.toShopId].name}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      offer.status === 'Completed'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-sky-500/20 text-sky-200'
                    }`}
                  >
                    {offer.status}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* Right: List New Surplus + Food Safety Lock + Neighbourhood Demand */}
        <div className="space-y-5 lg:col-span-5">
          <SpotlightCard spotlightColor={theme.spotlightRgba} className="exchange-reveal p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-white">
                List Surplus Stock to Network
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
                <Lock className="h-3 w-3" />
                Safety Lock On
              </span>
            </div>

            <form onSubmit={handleCreateOffer} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Select Batch from {activeShop.name}
                </label>
                <select
                  value={selectedBatch?.id ?? ''}
                  onChange={(e) => setSelectedBatchId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-slate-900/80 px-3 py-2.5 text-xs text-white outline-none focus:border-sky-400"
                >
                  {activeShopBatches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.quantity} {b.unit} •{' '}
                      {b.daysUntilExpiry <= 0 ? 'EXPIRED — Locked' : `Exp ${b.daysUntilExpiry}d`})
                    </option>
                  ))}
                </select>
              </div>

              {selectedBatch && (
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Quantity to Offer</span>
                    <span className="font-bold text-sky-300">
                      {Math.min(selectedBatch.quantity, listQty)} {selectedBatch.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={Math.max(1, selectedBatch.quantity)}
                    value={Math.min(selectedBatch.quantity, listQty)}
                    onChange={(e) => setListQty(Number(e.target.value))}
                    className="mt-1.5 w-full accent-sky-400"
                  />
                  <p className="mt-1 text-[11px] text-slate-400">
                    Suggested B2B transfer rate:{' '}
                    <span className="font-semibold text-white">
                      {formatBDT(Math.max(1, Math.round(selectedBatch.purchasePrice * 0.96)))}/
                      {selectedBatch.unit}
                    </span>{' '}
                    (4% below wholesale)
                  </p>
                </div>
              )}

              {selectedBatch && selectedBatch.daysUntilExpiry <= 2 && (
                <div className="rounded-xl border border-rose-400/40 bg-rose-950/35 px-3 py-2 text-[11px] font-semibold text-rose-200">
                  Safety Lock Triggered: Expired or &lt;48h batches cannot be listed for transfer.
                </div>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                disabled={!selectedBatch || selectedBatch.quantity === 0 || selectedBatch.daysUntilExpiry <= 2}
                className={`flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg disabled:opacity-40`}
              >
                <PlusCircle className="h-4 w-4" />
                Publish Offer to {partnerShop.name}
              </motion.button>
            </form>

            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              <strong className="text-slate-200">Safety Rule:</strong> Expired, damaged, or
              batches within 48 hours of expiry are automatically blocked from transfer.
            </p>
          </SpotlightCard>

          <SpotlightCard spotlightColor={theme.spotlightRgba} className="exchange-reveal p-5">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-sky-400" />
              <h2 className="font-display text-base font-bold text-white">
                Collective Demand Pulse
              </h2>
            </div>
            <div className="mt-3 space-y-2.5">
              {NEIGHBOURHOOD_PULSE_SIGNALS.map((sig) => (
                <div
                  key={sig.id}
                  className="rounded-xl border border-white/10 bg-slate-900/60 p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{sig.product}</span>
                    <span className="rounded-md bg-sky-500/20 px-2 py-0.5 font-bold text-sky-300">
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

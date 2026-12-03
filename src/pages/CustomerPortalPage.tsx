import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  ScanBarcode,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
} from 'lucide-react';
import { LivingShopBackdrop } from '../components/layout/LivingShopBackdrop';
import { SpotlightCard } from '../components/ui/Effects';
import { useShop } from '../context/ShopContext';
import { PAGE_THEMES } from '../lib/pageThemes';
import { formatBDT } from '../lib/utils';

gsap.registerPlugin(useGSAP);

export function CustomerPortalPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { batches, shops } = useShop();
  const theme = PAGE_THEMES.customer;

  const [barcodeInput, setBarcodeInput] = useState('8941100310421');
  const [reservedIds, setReservedIds] = useState<string[]>([]);

  useGSAP(
    () => {
      gsap.from('.cust-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: pageRef }
  );

  const verifiedBatch = batches.find(
    (b) =>
      b.barcode === barcodeInput.trim() ||
      b.name.toLowerCase().includes(barcodeInput.trim().toLowerCase())
  );

  // Live deals: batches where Shopkeeper applied a rescue discount OR recommended near-expiry deals
  const localDeals = batches.filter(
    (b) =>
      b.quantity > 0 &&
      b.daysUntilExpiry > 0 &&
      (b.rescuedDiscountApplied || b.recommendedDiscountPct)
  );

  const handleReservePickup = (batchId: string, productName: string, shopName: string) => {
    if (reservedIds.includes(batchId)) return;
    const pickupCode = `MM-${Math.floor(100 + Math.random() * 899)}`;
    setReservedIds((prev) => [...prev, batchId]);
    toast.success(
      `Pickup code ${pickupCode} reserved for ${productName} at ${shopName}!`
    );
  };

  return (
    <div ref={pageRef} className="relative min-h-screen overflow-x-hidden text-slate-100">
      <LivingShopBackdrop intensity="hero" themeKey="customer" />

      {/* Header */}
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/65 px-3.5 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:border-emerald-400/45 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Overview
        </button>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-300 text-slate-950 shadow-lg">
              <ShoppingBag className="h-4.5 w-4.5" />
            </div>
            <span className="font-display text-base font-bold text-white">
              MudiMitra Buyer Check
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('/portal')}
            className="hidden rounded-xl border border-amber-400/35 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur-md hover:bg-amber-500/25 sm:inline-block"
          >
            Shopkeeper Portal →
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20 mx-auto max-w-6xl space-y-8 px-4 pb-16 pt-2 sm:px-6">
        {/* Hero Intro */}
        <div className="cust-reveal text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-200 backdrop-blur-md">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
            Customer Portal • Authenticity Check &amp; Neighbourhood Rescue Deals
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Verify Products &amp; Grab Local Fresh Deals
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-200/90">
            Scan or enter a product barcode to verify batch expiry and distributor status before buying,
            or claim live markdown deals from nearby mudi dokans.
          </p>
        </div>

        {/* Two-Column Interactive Stage */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Product Authenticity & Expiry Checker */}
          <div className="cust-reveal lg:col-span-5">
            <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-6">
              <div className="flex items-center gap-2">
                <ScanBarcode className="h-5 w-5 text-emerald-400" />
                <h2 className="font-display text-lg font-bold text-white">
                  Product &amp; Expiry Verification
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Check batch expiry and distributor registration record
              </p>

              {/* Barcode Input */}
              <div className="relative mt-4">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={barcodeInput}
                  onChange={(e) => setBarcodeInput(e.target.value)}
                  placeholder="Enter barcode or product name..."
                  className="w-full rounded-xl border border-white/15 bg-slate-900/80 py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-emerald-400"
                />
              </div>

              {/* Quick Sample Barcodes */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  { code: '8941100310421', label: 'Olympic Biscuit' },
                  { code: '8941100112008', label: 'Aarong Milk (Flagged)' },
                  { code: '8941100441109', label: 'Potata (Expired)' },
                  { code: '8941100205116', label: 'Rupchanda Oil' },
                ].map((sample) => (
                  <button
                    key={sample.code}
                    type="button"
                    onClick={() => setBarcodeInput(sample.code)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                      barcodeInput === sample.code
                        ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              {/* Verification Output */}
              {verifiedBatch ? (
                <div
                  className={`mt-5 rounded-2xl border p-4 text-xs ${
                    verifiedBatch.daysUntilExpiry <= 0
                      ? 'border-rose-500/55 bg-rose-950/45'
                      : verifiedBatch.anomalyFlag
                      ? 'border-amber-400/45 bg-amber-950/35'
                      : 'border-emerald-400/40 bg-emerald-950/30'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {verifiedBatch.daysUntilExpiry <= 0 ? (
                      <>
                        <AlertTriangle className="h-4 w-4 text-rose-400" />
                        <span className="text-rose-200">
                          EXPIRED BATCH — DO NOT BUY (Locked by Store)
                        </span>
                      </>
                    ) : verifiedBatch.anomalyFlag ? (
                      <>
                        <AlertTriangle className="h-4 w-4 text-amber-300" />
                        <span className="text-amber-200">
                          Verification Notice — Check Invoice
                        </span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        <span className="text-emerald-200">
                          Registered Distributor Batch
                        </span>
                      </>
                    )}
                  </div>

                  <p className="mt-2 font-display text-sm font-bold text-white">
                    {verifiedBatch.name}
                  </p>
                  <div className="mt-2 space-y-1 text-slate-200">
                    <p>
                      <span className="text-slate-400">Batch:</span> #{verifiedBatch.id} •{' '}
                      <span className="text-slate-400">MRP:</span>{' '}
                      {formatBDT(verifiedBatch.sellingPrice)}
                    </p>
                    <p>
                      <span className="text-slate-400">Expiry:</span>{' '}
                      <span
                        className={
                          verifiedBatch.daysUntilExpiry <= 0
                            ? 'font-bold text-rose-300'
                            : verifiedBatch.daysUntilExpiry <= 7
                            ? 'font-semibold text-amber-300'
                            : 'font-semibold text-emerald-300'
                        }
                      >
                        {verifiedBatch.daysUntilExpiry <= 0
                          ? `EXPIRED (${verifiedBatch.expiryDate})`
                          : `${verifiedBatch.expiryDate} (${verifiedBatch.daysUntilExpiry} days left)`}
                      </span>
                    </p>
                    <p>
                      <span className="text-slate-400">Distributor:</span>{' '}
                      {verifiedBatch.supplier}
                    </p>
                    <p>
                      <span className="text-slate-400">Store:</span>{' '}
                      {shops[verifiedBatch.shopId].name}
                    </p>
                  </div>

                  {verifiedBatch.anomalyFlag && (
                    <p className="mt-2 rounded-lg bg-amber-500/15 p-2 text-[11px] text-amber-200">
                      {verifiedBatch.anomalyFlag}
                    </p>
                  )}

                  <p className="mt-3 text-[10px] leading-relaxed text-slate-400">
                    Disclaimer: Barcode lookup checks against registered shop &amp; distributor logs; full product authenticity requires official manufacturer verification.
                  </p>
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-xs text-slate-400">
                  No matching batch found for &quot;{barcodeInput}&quot;. Try one of the sample barcodes above.
                </div>
              )}
            </SpotlightCard>
          </div>

          {/* Right: Live Nearby Rescue Deals (Connected to Shopkeeper Expiry Rescue!) */}
          <div className="cust-reveal lg:col-span-7">
            <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-amber-300" />
                    <h2 className="font-display text-lg font-bold text-white">
                      Today&apos;s Neighbourhood Rescue Deals
                    </h2>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Fresh packaged goods offered at markdown prices before expiry — pick up directly from your local shop.
                  </p>
                </div>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-200">
                  {localDeals.length} Live Deals
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {localDeals.map((deal) => {
                  const pct = deal.rescuedDiscountApplied ?? deal.recommendedDiscountPct ?? 10;
                  const dealPrice = Math.round(deal.sellingPrice * (1 - pct / 100));
                  const shop = shops[deal.shopId];
                  const isLivePromo = Boolean(deal.rescuedDiscountApplied);
                  const reserved = reservedIds.includes(deal.id);

                  return (
                    <motion.div
                      key={deal.id}
                      layout
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-slate-900/70 p-4"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                            <Tag className="h-3 w-3" />
                            {pct}% OFF
                          </span>
                          {isLivePromo && (
                            <span className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-200">
                              Store Confirmed Deal
                            </span>
                          )}
                          <span className="text-[11px] text-slate-400">
                            {deal.daysUntilExpiry}d expiry left • {deal.quantity} {deal.unit} left
                          </span>
                        </div>

                        <h3 className="font-display text-base font-bold text-white">
                          {deal.name}
                        </h3>

                        <p className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                          <Store className="h-3.5 w-3.5 text-emerald-400" />
                          <span>{shop.name}</span>
                          <span className="text-slate-500">•</span>
                          <MapPin className="h-3 w-3 text-amber-400" />
                          <span className="text-slate-400">{shop.area}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xs text-slate-400 line-through">
                            {formatBDT(deal.sellingPrice)}
                          </p>
                          <p className="font-display text-xl font-bold text-emerald-300">
                            {formatBDT(dealPrice)}
                          </p>
                        </div>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.95 }}
                          disabled={reserved}
                          onClick={() => handleReservePickup(deal.id, deal.name, shop.name)}
                          className={`rounded-xl px-4 py-2.5 text-xs font-bold shadow-lg transition ${
                            reserved
                              ? 'border border-emerald-400/40 bg-emerald-500/20 text-emerald-200'
                              : `bg-gradient-to-r ${theme.buttonGradientClass} text-slate-950`
                          }`}
                        >
                          {reserved ? 'Reserved ✓' : 'Reserve Pickup'}
                        </motion.button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </main>
    </div>
  );
}

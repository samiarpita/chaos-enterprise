import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  PackageSearch,
  Plus,
  ScanBarcode,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { SpotlightCard } from '../components/ui/Effects';
import { useShop } from '../context/ShopContext';
import type { ProductBatch } from '../data/mockRetailData';
import { PAGE_THEMES } from '../lib/pageThemes';
import { formatBDT } from '../lib/utils';

gsap.registerPlugin(useGSAP);

type CategoryFilter = 'All' | ProductBatch['category'];

export function InventoryPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const { activeShop, activeShopBatches, recordSale, addProductBatch } = useShop();
  const theme = PAGE_THEMES.inventory;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [scannerOpen, setScannerOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [scannedBarcode, setScannedBarcode] = useState('8941100112008');

  const [newForm, setNewForm] = useState({
    name: '',
    category: 'Snacks' as ProductBatch['category'],
    barcode: '',
    supplier: 'Mirpur Agro Distributors',
    quantity: 20,
    unit: 'packets',
    purchasePrice: 22,
    sellingPrice: 28,
    daysUntilExpiry: 30,
  });

  useGSAP(
    () => {
      gsap.from('.inv-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
      });
    },
    { scope: pageRef, dependencies: [activeShop.id] }
  );

  // Sort FIFO: soonest expiry first
  const sortedBatches = [...activeShopBatches]
    .sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry)
    .filter((b) => {
      const matchesCategory = category === 'All' || b.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.barcode.includes(q) ||
        b.supplier.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

  const scannedMatch = activeShopBatches.find((b) => b.barcode === scannedBarcode);

  const handleAddBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.name.trim()) return;
    addProductBatch(newForm);
    setNewForm({
      name: '',
      category: 'Snacks',
      barcode: '',
      supplier: 'Mirpur Agro Distributors',
      quantity: 20,
      unit: 'packets',
      purchasePrice: 22,
      sellingPrice: 28,
      daysUntilExpiry: 30,
    });
    setAddModalOpen(false);
  };

  return (
    <div ref={pageRef} className="space-y-6">
      {/* Header */}
      <div className="inv-reveal flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
            <PackageSearch className="h-3.5 w-3.5 text-violet-300" />
            FIFO Batch Tracking &amp; Anomaly Verification
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Smart Batch Inventory — {activeShop.name}
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Batches sorted by nearest expiry (sell older eligible stock first) with barcode &amp; supplier anomaly checks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setScannerOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/20 px-4 py-2.5 text-xs font-bold text-violet-100 backdrop-blur-md hover:bg-violet-500/30"
          >
            <ScanBarcode className="h-4 w-4 text-amber-300" />
            Barcode &amp; Anomaly Scan
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setAddModalOpen(true)}
            className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-violet-500/20`}
          >
            <Plus className="h-4 w-4" />
            Add Batch
          </motion.button>
        </div>
      </div>

      {/* Search & Category Filter */}
      <SpotlightCard spotlightColor={theme.spotlightRgba} className="inv-reveal p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search product, barcode, or supplier..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-900/75 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition focus:border-violet-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              ['All', 'Snacks', 'Cooking Oil', 'Dairy', 'Noodles', 'Beverage'] as CategoryFilter[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? 'border-violet-400/60 bg-violet-500/25 text-violet-100'
                    : 'border-white/10 bg-slate-900/50 text-slate-300 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </SpotlightCard>

      {/* Batch List (FIFO Order) */}
      <div className="space-y-3">
        {sortedBatches.map((batch) => {
          const isExpired = batch.daysUntilExpiry <= 0;
          const firstSellableId = sortedBatches.find((b) => b.daysUntilExpiry > 0)?.id;
          return (
          <SpotlightCard
            key={batch.id}
            spotlightColor={
              isExpired
                ? 'rgba(244, 63, 94, 0.22)'
                : batch.anomalyFlag
                ? 'rgba(245, 158, 11, 0.2)'
                : theme.spotlightRgba
            }
            className={`inv-reveal p-4 sm:p-5 ${isExpired ? 'border-rose-500/40' : ''}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                    #{batch.id}
                  </span>
                  {isExpired ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/50 bg-rose-500/25 px-2.5 py-0.5 text-[10px] font-bold text-rose-200">
                      <Lock className="h-3 w-3" />
                      {batch.expiredStatus === 'ReturnClaimed'
                        ? 'EXPIRED • RETURN CLAIMED'
                        : batch.expiredStatus === 'WrittenOff'
                        ? 'EXPIRED • WRITTEN OFF'
                        : 'EXPIRED • QUARANTINED'}
                    </span>
                  ) : batch.id === firstSellableId ? (
                    <span className="rounded-full border border-amber-400/40 bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                      FIFO: Sell First
                    </span>
                  ) : null}
                  <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-violet-200">
                    {batch.category}
                  </span>
                  {batch.anomalyFlag && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/45 bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-bold text-rose-200">
                      <ShieldAlert className="h-3 w-3" />
                      Supplier / Price Anomaly
                    </span>
                  )}
                </div>

                <h3 className="font-display text-base font-bold text-white">
                  {batch.name}
                </h3>

                <p className="text-xs text-slate-300">
                  Barcode: <span className="font-mono text-slate-200">{batch.barcode}</span> •
                  Supplier: <span className="text-slate-200">{batch.supplier}</span>
                </p>

                {batch.anomalyFlag && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    {batch.anomalyFlag}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <div className="text-right">
                  <p className="font-display text-lg font-bold text-white">
                    {batch.quantity} <span className="text-xs font-normal text-slate-400">{batch.unit}</span>
                  </p>
                  <p className="text-xs text-slate-400">
                    Buy {formatBDT(batch.purchasePrice)} • Sell{' '}
                    <span className="font-semibold text-emerald-300">
                      {formatBDT(batch.sellingPrice)}
                    </span>
                  </p>
                  <p
                    className={`text-[11px] font-semibold ${
                      batch.daysUntilExpiry <= 7 ? 'text-rose-300' : 'text-slate-400'
                    }`}
                  >
                    {isExpired
                      ? `Expired ${Math.abs(batch.daysUntilExpiry)}d ago (${batch.expiryDate})`
                      : `Exp: ${batch.expiryDate} (${batch.daysUntilExpiry}d left)`}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {isExpired ? (
                    <span className="inline-flex items-center gap-1 rounded-xl border border-rose-400/35 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-200">
                      <Lock className="h-3.5 w-3.5" />
                      Locked
                    </span>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.93 }}
                      onClick={() => recordSale(batch.id, 1, 'Inventory Counter')}
                      disabled={batch.quantity === 0}
                      className="rounded-xl border border-violet-400/40 bg-violet-500/20 px-3.5 py-2 text-xs font-semibold text-violet-100 hover:bg-violet-500/30 disabled:opacity-40"
                    >
                      -1 Sold
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>
          );
        })}
      </div>

      {/* Barcode & Anomaly Scan Simulator Modal */}
      <AnimatePresence>
        {scannerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setScannerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              data-lenis-prevent
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-violet-400/35 bg-slate-950/95 p-6 backdrop-blur-2xl shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ScanBarcode className="h-5 w-5 text-amber-300" />
                  <h2 className="font-display text-lg font-bold text-white">
                    Barcode &amp; Anomaly Check Simulator
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setScannerOpen(false)}
                  className="rounded-lg bg-white/5 p-1.5 text-slate-300 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Animated Laser Scan Viewport */}
              <div className="relative mt-4 overflow-hidden rounded-2xl border border-violet-400/30 bg-slate-900/90 p-6 text-center">
                <motion.div
                  animate={{ y: [-24, 52, -24] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="mx-auto h-0.5 w-4/5 bg-gradient-to-r from-transparent via-rose-400 to-transparent shadow-[0_0_12px_#fb7185]"
                />
                <div className="mt-2 font-mono text-2xl tracking-[0.28em] text-slate-200">
                  |||| || |||| ||| ||
                </div>
                <p className="mt-1 font-mono text-xs text-violet-300">
                  {scannedBarcode}
                </p>
              </div>

              {/* Test Different Product Barcodes */}
              <div className="mt-4 flex flex-wrap gap-2">
                {activeShopBatches.slice(0, 4).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setScannedBarcode(b.barcode)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                      scannedBarcode === b.barcode
                        ? 'border-violet-400 bg-violet-500/25 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {b.name.split(' ').slice(0, 2).join(' ')}
                  </button>
                ))}
              </div>

              {/* Verification Result */}
              {scannedMatch ? (
                <div
                  className={`mt-4 rounded-2xl border p-4 text-xs ${
                    scannedMatch.anomalyFlag
                      ? 'border-amber-400/45 bg-amber-950/35 text-amber-100'
                      : 'border-emerald-400/40 bg-emerald-950/30 text-emerald-100'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {scannedMatch.anomalyFlag ? (
                      <>
                        <AlertTriangle className="h-4 w-4 text-amber-300" />
                        Anomaly Flagged — Manual Verification Recommended
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        Batch Record Matched Registered Distributor
                      </>
                    )}
                  </div>
                  <p className="mt-1.5 text-slate-200">
                    <strong>Product:</strong> {scannedMatch.name} |{' '}
                    <strong>Supplier:</strong> {scannedMatch.supplier}
                  </p>
                  {scannedMatch.anomalyFlag && (
                    <p className="mt-1 text-amber-200">{scannedMatch.anomalyFlag}</p>
                  )}
                  <p className="mt-2 text-[11px] text-slate-400">
                    Note: Barcode checks flag inconsistencies against registered records; full authenticity verification requires trusted manufacturer records.
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-xs text-slate-400">
                  Select a sample barcode above to inspect its verification status.
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Batch Modal */}
      <AnimatePresence>
        {addModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAddModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.form
              data-lenis-prevent
              onSubmit={handleAddBatch}
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md space-y-3.5 rounded-3xl border border-violet-400/35 bg-slate-950/95 p-6 backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">
                  Add Product Batch
                </h2>
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="rounded-lg bg-white/5 p-1.5 text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <input
                required
                placeholder="Product Name (e.g. ACI Pure Salt 1kg)"
                value={newForm.name}
                onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2.5 text-xs text-white outline-none focus:border-violet-400"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newForm.category}
                  onChange={(e) =>
                    setNewForm({
                      ...newForm,
                      category: e.target.value as ProductBatch['category'],
                    })
                  }
                  className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white outline-none"
                >
                  <option value="Snacks">Snacks</option>
                  <option value="Cooking Oil">Cooking Oil</option>
                  <option value="Dairy">Dairy</option>
                  <option value="Noodles">Noodles</option>
                  <option value="Beverage">Beverage</option>
                  <option value="Staples">Staples</option>
                </select>
                <input
                  type="number"
                  min={1}
                  placeholder="Quantity"
                  value={newForm.quantity}
                  onChange={(e) =>
                    setNewForm({ ...newForm, quantity: Number(e.target.value) })
                  }
                  className="rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="text-[10px] text-slate-400">Buy ৳</label>
                  <input
                    type="number"
                    min={1}
                    value={newForm.purchasePrice}
                    onChange={(e) =>
                      setNewForm({ ...newForm, purchasePrice: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400">Sell ৳</label>
                  <input
                    type="number"
                    min={1}
                    value={newForm.sellingPrice}
                    onChange={(e) =>
                      setNewForm({ ...newForm, sellingPrice: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400">Expiry (Days)</label>
                  <input
                    type="number"
                    min={1}
                    value={newForm.daysUntilExpiry}
                    onChange={(e) =>
                      setNewForm({ ...newForm, daysUntilExpiry: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`w-full rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} py-2.5 text-xs font-bold text-slate-950`}
              >
                Save Batch to {activeShop.name}
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

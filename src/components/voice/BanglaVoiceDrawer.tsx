import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Mic, Send, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { formatBDT } from '../../lib/utils';

const PRESET_COMMANDS = [
  'Ajke 5 packet Olympic biscuit bikri hoyeche',
  'Ajke 2 bottle Rupchanda tel bikri hoyeche',
  'Kon product gulo expiry er kachakachi?',
  'Agami shoptah e koto tel order korte hobe?',
];

export function BanglaVoiceDrawer() {
  const {
    voiceDrawerOpen,
    setVoiceDrawerOpen,
    activeShop,
    activeShopBatches,
    recordSale,
  } = useShop();

  const [transcript, setTranscript] = useState(PRESET_COMMANDS[0]);
  const [listening, setListening] = useState(false);

  // Simple deterministic intent parser (Round 1 safe confirmation preview)
  const lower = transcript.toLowerCase();
  const qtyMatch = transcript.match(/\d+/);
  const parsedQty = qtyMatch ? Number(qtyMatch[0]) : 1;

  const isExpiryQuery = lower.includes('expiry') || lower.includes('মেয়াদ');
  const isRestockQuery = lower.includes('order') || lower.includes('অর্ডার');
  const matchedOil = lower.includes('tel') || lower.includes('oil') || lower.includes('তেল');
  const targetBatch = matchedOil
    ? activeShopBatches.find((b) => b.category === 'Cooking Oil') ?? activeShopBatches[0]
    : activeShopBatches.find((b) => b.category === 'Snacks') ?? activeShopBatches[0];

  const nearExpiryList = activeShopBatches.filter((b) => b.daysUntilExpiry <= 10);

  const handleSimulateMic = () => {
    setListening(true);
    setTimeout(() => setListening(false), 1200);
  };

  const handleConfirmAction = () => {
    if (!targetBatch) return;
    recordSale(targetBatch.id, parsedQty, 'Bangla Voice');
    setVoiceDrawerOpen(false);
  };

  return (
    <AnimatePresence>
      {voiceDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setVoiceDrawerOpen(false)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            data-lenis-prevent
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-t-3xl border border-emerald-400/35 bg-slate-950/95 p-6 backdrop-blur-2xl shadow-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                  <Mic className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    বাংলা ভয়েস অ্যাসিস্ট্যান্ট
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Speech → Intent Extraction → Explicit Confirmation ({activeShop.name})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setVoiceDrawerOpen(false)}
                className="rounded-lg bg-white/5 p-1.5 text-slate-300 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mic Simulation Button */}
            <div className="mt-5 flex flex-col items-center rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={handleSimulateMic}
                className={`flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition ${
                  listening
                    ? 'animate-pulse bg-rose-500 text-white shadow-rose-500/40'
                    : 'bg-gradient-to-br from-emerald-400 to-amber-400 text-slate-950 shadow-emerald-500/30'
                }`}
              >
                <Mic className="h-6 w-6" />
              </motion.button>
              <p className="mt-2 text-xs text-slate-300">
                {listening
                  ? 'Listening to Bangla / Banglish speech...'
                  : 'Tap mic to simulate listening, or pick/type a command below'}
              </p>
            </div>

            {/* Preset Command Chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {PRESET_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => setTranscript(cmd)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] transition ${
                    transcript === cmd
                      ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                  }`}
                >
                  &quot;{cmd}&quot;
                </button>
              ))}
            </div>

            {/* Editable Transcript */}
            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                className="flex-1 rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2.5 text-xs text-white outline-none focus:border-emerald-400"
              />
              <span className="inline-flex items-center rounded-xl border border-white/10 bg-white/5 px-3 text-slate-400">
                <Send className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* Extracted Action / Answer Preview + Confirmation */}
            <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-950/25 p-4 text-xs">
              {isExpiryQuery ? (
                <div>
                  <p className="font-bold text-amber-300">
                    Near-Expiry Summary ({nearExpiryList.length} items):
                  </p>
                  <ul className="mt-1.5 space-y-1 text-slate-200">
                    {nearExpiryList.map((item) => (
                      <li key={item.id}>
                        • {item.name} — {item.quantity} {item.unit} ({item.daysUntilExpiry}d left)
                      </li>
                    ))}
                  </ul>
                </div>
              ) : isRestockQuery ? (
                <div>
                  <p className="font-bold text-cyan-300">
                    Restock Recommendation (Cooking Oil):
                  </p>
                  <p className="mt-1 text-slate-200">
                    Current stock is low before Thursday–Friday rush. Recommended order:{' '}
                    <strong className="text-white">+26 bottles</strong> (~৳4,212).
                  </p>
                </div>
              ) : targetBatch ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-emerald-300">
                      Parsed Sale Action (Awaiting Confirmation)
                    </p>
                    <p className="mt-1 text-slate-200">
                      Deduct <strong>{parsedQty} {targetBatch.unit}</strong> of{' '}
                      <strong>{targetBatch.name}</strong> (+
                      {formatBDT(parsedQty * targetBatch.sellingPrice)})
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={handleConfirmAction}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-lg"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Confirm Update
                  </motion.button>
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

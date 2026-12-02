import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, CheckCircle2, ShoppingCart, TrendingUp } from 'lucide-react';
import { NumberTicker, SpotlightCard } from '../components/ui/Effects';
import { useShop } from '../context/ShopContext';
import { FORECAST_SERIES } from '../data/mockRetailData';
import { PAGE_THEMES } from '../lib/pageThemes';
import { formatBDT } from '../lib/utils';

gsap.registerPlugin(useGSAP);

type ScenarioKey = 'normal' | 'weekend' | 'seasonal';

const SCENARIO_MULTIPLIERS: Record<
  ScenarioKey,
  { label: string; factor: number; note: string }
> = {
  normal: {
    label: 'Normal Week',
    factor: 1,
    note: 'Baseline historical moving average + day-of-week pattern.',
  },
  weekend: {
    label: 'Thu–Fri Surge',
    factor: 1.25,
    note: 'Models +25% pre-weekend cooking oil, snacks & staple restocking.',
  },
  seasonal: {
    label: 'Festival / Heatwave',
    factor: 1.45,
    note: 'Models +45% seasonal spike on beverages, dairy & snacks.',
  },
};

export function ForecastPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const { activeShop, activeShopBatches } = useShop();
  const [scenario, setScenario] = useState<ScenarioKey>('weekend');
  const [restockSent, setRestockSent] = useState(false);
  const theme = PAGE_THEMES.forecast;

  useGSAP(
    () => {
      gsap.from('.forecast-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope: pageRef, dependencies: [activeShop.id] }
  );

  const multiplier = SCENARIO_MULTIPLIERS[scenario].factor;

  const chartData = useMemo(
    () =>
      FORECAST_SERIES.map((pt) => ({
        day: pt.day,
        actual: pt.actual,
        predicted: Math.round(pt.predicted * multiplier),
        restockSuggested: Math.round(pt.restockSuggested * multiplier),
      })),
    [multiplier]
  );

  const restockPlan = activeShopBatches.map((b) => {
    const next7DaysDemand = Math.round(b.dailySalesVelocity * 7 * multiplier);
    const recommendedOrder = Math.max(0, next7DaysDemand - b.quantity);
    return {
      ...b,
      next7DaysDemand,
      recommendedOrder,
      estOrderCost: recommendedOrder * b.purchasePrice,
    };
  });

  const totalWeeklyUnits = chartData.reduce((s, d) => s + d.predicted, 0);
  const totalRestockCost = restockPlan.reduce((s, r) => s + r.estOrderCost, 0);

  const handleConfirmOrder = () => {
    setRestockSent(true);
    toast.success(
      `Generated smart distributor restock list (${formatBDT(totalRestockCost)}) for ${activeShop.name}`
    );
  };

  return (
    <div ref={pageRef} className="space-y-6">
      {/* Header */}
      <div className="forecast-reveal flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/35 bg-yellow-500/15 px-3 py-1 text-xs font-semibold text-yellow-200">
            <BarChart3 className="h-3.5 w-3.5 text-amber-300" />
            Demand Forecasting &amp; Smart Restock
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Weekly Demand Forecast — {activeShop.name}
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            {SCENARIO_MULTIPLIERS[scenario].note}
          </p>
        </div>

        {/* Scenario Switcher */}
        <div className="flex rounded-xl border border-white/10 bg-slate-900/75 p-1">
          {(['normal', 'weekend', 'seasonal'] as ScenarioKey[]).map((key) => {
            const active = scenario === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setScenario(key);
                  setRestockSent(false);
                }}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="forecast-scenario-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-amber-400 to-cyan-400"
                  />
                )}
                <span className="relative z-10">{SCENARIO_MULTIPLIERS[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="forecast-reveal grid gap-4 sm:grid-cols-3">
        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">
              Projected 7-Day Unit Demand
            </span>
            <TrendingUp className="h-4.5 w-4.5 text-amber-400" />
          </div>
          <div className="mt-2.5 font-display text-2xl font-bold text-amber-300">
            <NumberTicker value={totalWeeklyUnits} suffix=" Units" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Modeled under {SCENARIO_MULTIPLIERS[scenario].label}
          </p>
        </SpotlightCard>

        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">
              Recommended Restock Budget
            </span>
            <ShoppingCart className="h-4.5 w-4.5 text-cyan-400" />
          </div>
          <div className="mt-2.5 font-display text-2xl font-bold text-cyan-300">
            <NumberTicker value={totalRestockCost} prefix="৳" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Avoids over-ordering slow-moving SKUs
          </p>
        </SpotlightCard>

        <SpotlightCard spotlightColor={theme.spotlightRgba} className="p-5">
          <span className="text-xs font-medium text-slate-300">
            Forecast Baseline Accuracy
          </span>
          <div className="mt-2.5 font-display text-2xl font-bold text-white">
            91.4%
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Simulated vs. 7-day shop baseline (Round 1 Mock)
          </p>
        </SpotlightCard>
      </div>

      {/* Recharts Animated Curve */}
      <SpotlightCard spotlightColor={theme.spotlightRgba} className="forecast-reveal p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Actual Sales vs. Predicted Demand (Sat – Fri)
            </h2>
            <p className="text-xs text-slate-400">
              Notice the Thursday–Friday retail demand surge across FMCG essentials
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-cyan-300">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" /> Actual
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-300">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Predicted
            </span>
          </div>
        </div>

        <div className="h-[290px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="gradPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.94)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: '#f8fafc',
                }}
              />
              <Area
                type="monotone"
                dataKey="actual"
                name="Actual Units"
                stroke="#06b6d4"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#gradActual)"
              />
              <Area
                type="monotone"
                dataKey="predicted"
                name="Predicted Units"
                stroke="#f59e0b"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#gradPredicted)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </SpotlightCard>

      {/* Distributor Restock Advisor */}
      <SpotlightCard spotlightColor={theme.spotlightRgba} className="forecast-reveal p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Smart Distributor Restock Advisor
            </h2>
            <p className="text-xs text-slate-400">
              Calculates exact restock quantities based on 7-day forecast minus current stock
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleConfirmOrder}
            className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${theme.buttonGradientClass} px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg`}
          >
            {restockSent ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Restock List Generated
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                Generate Restock List ({formatBDT(totalRestockCost)})
              </>
            )}
          </motion.button>
        </div>

        <div className="mt-4 space-y-2.5">
          {restockPlan.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/65 px-4 py-3 text-xs"
            >
              <div>
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-slate-400">
                  In Stock: {item.quantity} {item.unit} • 7-Day Forecast:{' '}
                  <span className="text-amber-300 font-semibold">
                    {item.next7DaysDemand} {item.unit}
                  </span>
                </p>
              </div>
              <div className="text-right">
                {item.recommendedOrder > 0 ? (
                  <>
                    <p className="font-bold text-cyan-300">
                      Order +{item.recommendedOrder} {item.unit}
                    </p>
                    <p className="text-slate-400">Est. {formatBDT(item.estOrderCost)}</p>
                  </>
                ) : (
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-300">
                    Stock Sufficient — Skip Order
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </SpotlightCard>
    </div>
  );
}

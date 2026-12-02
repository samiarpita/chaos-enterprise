export type PageThemeKey =
  | 'landing'
  | 'portal'
  | 'customer'
  | 'dashboard'
  | 'risk'
  | 'rescue'
  | 'exchange'
  | 'inventory'
  | 'forecast';

export interface PageTheme {
  key: PageThemeKey;
  label: string;
  accentHex: string;
  secondaryHex: string;
  spotlightRgba: string;
  backdropGradient: string;
  badgeClass: string;
  navActiveClass: string;
  buttonGradientClass: string;
}

export const PAGE_THEMES: Record<PageThemeKey, PageTheme> = {
  landing: {
    key: 'landing',
    label: 'Warm Market Emerald & Amber',
    accentHex: '#10b981',
    secondaryHex: '#f59e0b',
    spotlightRgba: 'rgba(16, 185, 129, 0.18)',
    backdropGradient:
      'radial-gradient(circle at 75% 30%, rgba(16,185,129,0.22), transparent 55%), radial-gradient(circle at 20% 80%, rgba(245,158,11,0.18), transparent 50%), linear-gradient(125deg, rgba(10,12,16,0.52) 0%, rgba(12,16,22,0.34) 55%, rgba(10,12,16,0.54) 100%)',
    badgeClass: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    navActiveClass: 'from-emerald-500/25 to-amber-500/10 text-emerald-200 border-emerald-400/35',
    buttonGradientClass: 'from-emerald-400 via-emerald-500 to-amber-400',
  },
  portal: {
    key: 'portal',
    label: 'Warm Amber & Terracotta Storefront',
    accentHex: '#f59e0b',
    secondaryHex: '#fb923c',
    spotlightRgba: 'rgba(245, 158, 11, 0.18)',
    backdropGradient:
      'radial-gradient(circle at 70% 30%, rgba(245,158,11,0.24), transparent 55%), radial-gradient(circle at 25% 75%, rgba(251,146,60,0.18), transparent 50%), linear-gradient(130deg, rgba(16,11,7,0.50) 0%, rgba(24,17,11,0.34) 55%, rgba(12,10,9,0.52) 100%)',
    badgeClass: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
    navActiveClass: 'from-amber-500/25 to-orange-500/10 text-amber-200 border-amber-400/35',
    buttonGradientClass: 'from-amber-400 via-amber-500 to-orange-400',
  },
  customer: {
    key: 'customer',
    label: 'Fresh Mint & Warm Coral Buyer',
    accentHex: '#34d399',
    secondaryHex: '#fb7185',
    spotlightRgba: 'rgba(52, 211, 153, 0.17)',
    backdropGradient:
      'radial-gradient(circle at 72% 28%, rgba(52,211,153,0.22), transparent 54%), radial-gradient(circle at 24% 78%, rgba(251,113,133,0.14), transparent 48%), linear-gradient(130deg, rgba(8,16,16,0.50) 0%, rgba(12,20,24,0.36) 55%, rgba(8,12,16,0.54) 100%)',
    badgeClass: 'border-emerald-300/35 bg-emerald-500/15 text-emerald-200',
    navActiveClass: 'from-emerald-400/25 to-teal-500/10 text-emerald-200 border-emerald-400/35',
    buttonGradientClass: 'from-emerald-400 via-teal-400 to-amber-300',
  },
  dashboard: {
    key: 'dashboard',
    label: 'Emerald & Warm Olive Pulse',
    accentHex: '#10b981',
    secondaryHex: '#84cc16',
    spotlightRgba: 'rgba(16, 185, 129, 0.18)',
    backdropGradient:
      'radial-gradient(circle at 78% 22%, rgba(16,185,129,0.20), transparent 52%), radial-gradient(circle at 20% 80%, rgba(217,119,6,0.14), transparent 50%), linear-gradient(180deg, rgba(8,14,14,0.48) 0%, rgba(10,16,22,0.38) 55%, rgba(8,12,16,0.56) 100%)',
    badgeClass: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    navActiveClass: 'from-emerald-500/25 to-emerald-500/5 text-emerald-200 border-emerald-400/35',
    buttonGradientClass: 'from-emerald-400 via-emerald-500 to-teal-400',
  },
  risk: {
    key: 'risk',
    label: 'Warm Crimson & Amber Alert',
    accentHex: '#f43f5e',
    secondaryHex: '#f59e0b',
    spotlightRgba: 'rgba(244, 63, 94, 0.18)',
    backdropGradient:
      'radial-gradient(circle at 75% 24%, rgba(244,63,94,0.22), transparent 52%), radial-gradient(circle at 22% 76%, rgba(245,158,11,0.16), transparent 48%), linear-gradient(180deg, rgba(20,10,14,0.52) 0%, rgba(18,14,20,0.42) 55%, rgba(12,10,14,0.58) 100%)',
    badgeClass: 'border-rose-400/35 bg-rose-500/15 text-rose-200',
    navActiveClass: 'from-rose-500/25 to-amber-500/10 text-rose-200 border-rose-400/35',
    buttonGradientClass: 'from-rose-400 via-rose-500 to-amber-400',
  },
  rescue: {
    key: 'rescue',
    label: 'Teal & Fresh Lime Recovery',
    accentHex: '#14b8a6',
    secondaryHex: '#84cc16',
    spotlightRgba: 'rgba(20, 184, 166, 0.18)',
    backdropGradient:
      'radial-gradient(circle at 75% 25%, rgba(20,184,166,0.22), transparent 52%), radial-gradient(circle at 22% 78%, rgba(132,204,22,0.16), transparent 48%), linear-gradient(180deg, rgba(8,18,18,0.50) 0%, rgba(10,20,22,0.40) 55%, rgba(8,14,16,0.56) 100%)',
    badgeClass: 'border-teal-400/35 bg-teal-500/15 text-teal-200',
    navActiveClass: 'from-teal-500/25 to-lime-500/10 text-teal-200 border-teal-400/35',
    buttonGradientClass: 'from-teal-400 via-emerald-500 to-lime-400',
  },
  exchange: {
    key: 'exchange',
    label: 'Ocean Cyan & Warm Indigo Mesh',
    accentHex: '#0ea5e9',
    secondaryHex: '#818cf8',
    spotlightRgba: 'rgba(14, 165, 233, 0.18)',
    backdropGradient:
      'radial-gradient(circle at 76% 24%, rgba(14,165,233,0.22), transparent 52%), radial-gradient(circle at 24% 76%, rgba(99,102,241,0.16), transparent 48%), linear-gradient(180deg, rgba(9,14,24,0.50) 0%, rgba(12,18,30,0.40) 55%, rgba(8,12,20,0.56) 100%)',
    badgeClass: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
    navActiveClass: 'from-sky-500/25 to-indigo-500/10 text-sky-200 border-sky-400/35',
    buttonGradientClass: 'from-sky-400 via-cyan-500 to-indigo-400',
  },
  inventory: {
    key: 'inventory',
    label: 'Warm Violet & Slate Indigo',
    accentHex: '#8b5cf6',
    secondaryHex: '#f59e0b',
    spotlightRgba: 'rgba(139, 92, 246, 0.18)',
    backdropGradient:
      'radial-gradient(circle at 76% 24%, rgba(139,92,246,0.22), transparent 52%), radial-gradient(circle at 24% 76%, rgba(245,158,11,0.14), transparent 48%), linear-gradient(180deg, rgba(14,12,24,0.50) 0%, rgba(15,15,26,0.42) 55%, rgba(10,10,18,0.58) 100%)',
    badgeClass: 'border-violet-400/35 bg-violet-500/15 text-violet-200',
    navActiveClass: 'from-violet-500/25 to-indigo-500/10 text-violet-200 border-violet-400/35',
    buttonGradientClass: 'from-violet-400 via-purple-500 to-amber-400',
  },
  forecast: {
    key: 'forecast',
    label: 'Golden Amber & Cyan Analytics',
    accentHex: '#eab308',
    secondaryHex: '#06b6d4',
    spotlightRgba: 'rgba(234, 179, 8, 0.18)',
    backdropGradient:
      'radial-gradient(circle at 76% 24%, rgba(234,179,8,0.22), transparent 52%), radial-gradient(circle at 24% 76%, rgba(6,182,212,0.16), transparent 48%), linear-gradient(180deg, rgba(16,14,10,0.50) 0%, rgba(14,18,24,0.42) 55%, rgba(10,12,16,0.58) 100%)',
    badgeClass: 'border-yellow-400/35 bg-yellow-500/15 text-yellow-200',
    navActiveClass: 'from-yellow-500/25 to-cyan-500/10 text-yellow-200 border-yellow-400/35',
    buttonGradientClass: 'from-amber-400 via-yellow-500 to-cyan-400',
  },
};

export function getThemeForPath(pathname: string): PageTheme {
  if (pathname.startsWith('/portal')) return PAGE_THEMES.portal;
  if (pathname.startsWith('/customer')) return PAGE_THEMES.customer;
  if (pathname.startsWith('/dashboard')) return PAGE_THEMES.dashboard;
  if (pathname.startsWith('/risk-radar')) return PAGE_THEMES.risk;
  if (pathname.startsWith('/expiry-rescue')) return PAGE_THEMES.rescue;
  if (pathname.startsWith('/stock-exchange')) return PAGE_THEMES.exchange;
  if (pathname.startsWith('/inventory')) return PAGE_THEMES.inventory;
  if (pathname.startsWith('/forecast')) return PAGE_THEMES.forecast;
  return PAGE_THEMES.landing;
}

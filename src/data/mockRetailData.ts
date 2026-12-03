export type ShopId = 'shop-a' | 'shop-b';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface ShopProfile {
  id: ShopId;
  name: string;
  banglaName: string;
  owner: string;
  area: string;
  distanceLabel: string;
  todaySalesBdt: number;
  lossesPreventedBdt: number;
  plan: 'Starter' | 'Pro';
}

export interface ProductBatch {
  id: string;
  shopId: ShopId;
  name: string;
  banglaName: string;
  category: 'Snacks' | 'Cooking Oil' | 'Dairy' | 'Noodles' | 'Beverage' | 'Staples';
  barcode: string;
  supplier: string;
  quantity: number;
  unit: string;
  purchasePrice: number;
  sellingPrice: number;
  expiryDate: string;
  daysUntilExpiry: number;
  dailySalesVelocity: number;
  riskLevel: RiskLevel;
  riskScore: number;
  riskType: 'Expiry' | 'Stockout' | 'Overstock' | 'Healthy' | 'Expired';
  estimatedLossBdt: number;
  riskReason: string;
  anomalyFlag?: string;
  recommendedDiscountPct?: number;
  rescuedDiscountApplied?: number;
  expiredStatus?: 'Quarantined' | 'ReturnClaimed' | 'WrittenOff';
}

export interface ExchangeOffer {
  id: string;
  fromShopId: ShopId;
  fromShopName: string;
  fromArea: string;
  toShopId: ShopId;
  productName: string;
  batchId: string;
  quantity: number;
  unit: string;
  offerPricePerUnit: number;
  normalWholesalePrice: number;
  daysUntilExpiry: number;
  distanceKm: number;
  status: 'Available' | 'Accepted' | 'Completed';
}

export interface ForecastPoint {
  day: string;
  actual: number;
  predicted: number;
  restockSuggested: number;
}

export const INITIAL_SHOPS: Record<ShopId, ShopProfile> = {
  'shop-a': {
    id: 'shop-a',
    name: 'Rahman Store',
    banglaName: 'রহমান স্টোর',
    owner: 'Md. Abdul Rahman',
    area: 'Mirpur 10, Block C, Dhaka',
    distanceLabel: 'Your Shop',
    todaySalesBdt: 18450,
    lossesPreventedBdt: 4280,
    plan: 'Pro',
  },
  'shop-b': {
    id: 'shop-b',
    name: 'Karim Varieties',
    banglaName: 'করিম ভ্যারাইটিজ',
    owner: 'Karim Uddin',
    area: 'Mirpur 11, Avenue 3, Dhaka',
    distanceLabel: '0.6 km away',
    todaySalesBdt: 14920,
    lossesPreventedBdt: 3150,
    plan: 'Pro',
  },
};

export const INITIAL_BATCHES: ProductBatch[] = [
  {
    id: 'B-101',
    shopId: 'shop-a',
    name: 'Olympic Energy Plus Biscuit',
    banglaName: 'অলিম্পিক এনার্জি প্লাস বিস্কুট',
    category: 'Snacks',
    barcode: '8941100310421',
    supplier: 'Mirpur Agro Distributors',
    quantity: 25,
    unit: 'packets',
    purchasePrice: 20,
    sellingPrice: 25,
    expiryDate: '2026-12-07',
    daysUntilExpiry: 5,
    dailySalesVelocity: 1.6,
    riskLevel: 'High',
    riskScore: 89,
    riskType: 'Expiry',
    estimatedLossBdt: 340,
    riskReason: 'Only ~8 packets likely to sell in 5 days at 1.6/day velocity; 17 packets exposed to expiry.',
    recommendedDiscountPct: 12,
  },
  {
    id: 'B-102',
    shopId: 'shop-a',
    name: 'Rupchanda Soyabean Oil (1L)',
    banglaName: 'রূপচাঁদা সয়াবিন তেল (১ লি.)',
    category: 'Cooking Oil',
    barcode: '8941100205116',
    supplier: 'Bengal FMCG Supply',
    quantity: 6,
    unit: 'bottles',
    purchasePrice: 162,
    sellingPrice: 175,
    expiryDate: '2027-06-15',
    daysUntilExpiry: 195,
    dailySalesVelocity: 4.5,
    riskLevel: 'High',
    riskScore: 84,
    riskType: 'Stockout',
    estimatedLossBdt: 780,
    riskReason: '1.3 days of stock remaining before Friday demand surge (avg 7 bottles/day on weekends).',
  },
  {
    id: 'B-103',
    shopId: 'shop-a',
    name: 'Maggi 2-Minute Masala Noodles (8-Pack)',
    banglaName: 'ম্যাগি নুডলস (৮ প্যাক)',
    category: 'Noodles',
    barcode: '8941100540992',
    supplier: 'Dhaka North Wholesale',
    quantity: 30,
    unit: 'packs',
    purchasePrice: 145,
    sellingPrice: 165,
    expiryDate: '2027-01-12',
    daysUntilExpiry: 41,
    dailySalesVelocity: 0.4,
    riskLevel: 'Medium',
    riskScore: 67,
    riskType: 'Overstock',
    estimatedLossBdt: 1450,
    riskReason: 'Overstocked by 22 packs (75 days coverage). Working capital ৳3,190 locked; nearby shop needs stock.',
    recommendedDiscountPct: 8,
  },
  {
    id: 'B-104',
    shopId: 'shop-a',
    name: 'Aarong UHT Fresh Milk (500ml)',
    banglaName: 'আড়ং ইউএইচটি দুধ (৫০০ মি.লি.)',
    category: 'Dairy',
    barcode: '8941100112008',
    supplier: 'Unverified Sub-Vendor #14',
    quantity: 18,
    unit: 'cartons',
    purchasePrice: 58,
    sellingPrice: 65,
    expiryDate: '2026-12-09',
    daysUntilExpiry: 7,
    dailySalesVelocity: 1.8,
    riskLevel: 'High',
    riskScore: 82,
    riskType: 'Expiry',
    estimatedLossBdt: 320,
    riskReason: '5–6 cartons projected unsold before expiry + supplier invoice price 11% below verified distributor rate.',
    anomalyFlag: 'Price & batch prefix mismatch vs. official distributor record — verify invoice manually.',
    recommendedDiscountPct: 10,
  },
  {
    id: 'B-105',
    shopId: 'shop-a',
    name: 'Mum Drinking Water (500ml Case)',
    banglaName: 'মাম ড্রিংকিং ওয়াটার (৫০০ মি.লি.)',
    category: 'Beverage',
    barcode: '8941100778012',
    supplier: 'Partex Beverage Depot',
    quantity: 42,
    unit: 'bottles',
    purchasePrice: 14,
    sellingPrice: 20,
    expiryDate: '2027-08-20',
    daysUntilExpiry: 261,
    dailySalesVelocity: 11.2,
    riskLevel: 'Low',
    riskScore: 18,
    riskType: 'Healthy',
    estimatedLossBdt: 0,
    riskReason: 'Healthy turnover; neighbourhood demand pulse shows +18% rising demand this week.',
  },
  {
    id: 'B-106',
    shopId: 'shop-a',
    name: 'Pran Potata Spicy Biscuit (100g)',
    banglaName: 'প্রাণ পটেটা স্পাইসি বিস্কুট',
    category: 'Snacks',
    barcode: '8941100441109',
    supplier: 'Mirpur Agro Distributors',
    quantity: 10,
    unit: 'packets',
    purchasePrice: 24,
    sellingPrice: 30,
    expiryDate: '2026-12-01',
    daysUntilExpiry: -2,
    dailySalesVelocity: 0,
    riskLevel: 'High',
    riskScore: 100,
    riskType: 'Expired',
    estimatedLossBdt: 240,
    expiredStatus: 'Quarantined',
    riskReason: 'Expired 2 days ago. Strictly locked from sale, discounts, and neighbour exchange—claim distributor return or write-off.',
  },
  {
    id: 'B-201',
    shopId: 'shop-b',
    name: 'Maggi 2-Minute Masala Noodles (8-Pack)',
    banglaName: 'ম্যাগি নুডলস (৮ প্যাক)',
    category: 'Noodles',
    barcode: '8941100540992',
    supplier: 'Dhaka North Wholesale',
    quantity: 2,
    unit: 'packs',
    purchasePrice: 148,
    sellingPrice: 165,
    expiryDate: '2027-02-01',
    daysUntilExpiry: 61,
    dailySalesVelocity: 3.8,
    riskLevel: 'High',
    riskScore: 86,
    riskType: 'Stockout',
    estimatedLossBdt: 620,
    riskReason: 'Critically low stock (<1 day). Nearby Rahman Store has 30 surplus packs available.',
  },
  {
    id: 'B-202',
    shopId: 'shop-b',
    name: 'Pran Frooto Mango Drink (250ml)',
    banglaName: 'প্রাণ ফ্রুটো আম জুস (২৫০ মি.লি.)',
    category: 'Beverage',
    barcode: '8941100993214',
    supplier: 'Mirpur Agro Distributors',
    quantity: 28,
    unit: 'bottles',
    purchasePrice: 22,
    sellingPrice: 30,
    expiryDate: '2026-12-08',
    daysUntilExpiry: 6,
    dailySalesVelocity: 2.1,
    riskLevel: 'High',
    riskScore: 79,
    riskType: 'Expiry',
    estimatedLossBdt: 330,
    riskReason: 'Projected 15 bottles unsold before expiry date.',
    recommendedDiscountPct: 15,
  },
];

export const INITIAL_EXCHANGE_OFFERS: ExchangeOffer[] = [
  {
    id: 'EX-301',
    fromShopId: 'shop-a',
    fromShopName: 'Rahman Store',
    fromArea: 'Mirpur 10, Block C',
    toShopId: 'shop-b',
    productName: 'Maggi 2-Minute Masala Noodles (8-Pack)',
    batchId: 'B-103',
    quantity: 15,
    unit: 'packs',
    offerPricePerUnit: 142,
    normalWholesalePrice: 148,
    daysUntilExpiry: 41,
    distanceKm: 0.6,
    status: 'Available',
  },
  {
    id: 'EX-302',
    fromShopId: 'shop-b',
    fromShopName: 'Karim Varieties',
    fromArea: 'Mirpur 11, Avenue 3',
    toShopId: 'shop-a',
    productName: 'Pran Frooto Mango Drink (250ml)',
    batchId: 'B-202',
    quantity: 12,
    unit: 'bottles',
    offerPricePerUnit: 20,
    normalWholesalePrice: 23,
    daysUntilExpiry: 6,
    distanceKm: 0.6,
    status: 'Available',
  },
];

export const FORECAST_SERIES: ForecastPoint[] = [
  { day: 'Sat', actual: 38, predicted: 36, restockSuggested: 40 },
  { day: 'Sun', actual: 42, predicted: 41, restockSuggested: 44 },
  { day: 'Mon', actual: 35, predicted: 37, restockSuggested: 38 },
  { day: 'Tue', actual: 44, predicted: 43, restockSuggested: 45 },
  { day: 'Wed', actual: 49, predicted: 47, restockSuggested: 50 },
  { day: 'Thu', actual: 61, predicted: 59, restockSuggested: 64 },
  { day: 'Fri', actual: 74, predicted: 72, restockSuggested: 78 },
];

export const NEIGHBOURHOOD_PULSE_SIGNALS = [
  {
    id: 'NP-1',
    product: 'Mum Drinking Water (500ml)',
    trend: '+18%',
    area: 'Mirpur 10–11 Cluster (14 shops)',
    note: 'Warm afternoon spike detected across 14 nearby shops.',
  },
  {
    id: 'NP-2',
    product: 'Soyabean Oil (1L)',
    trend: '+34%',
    area: 'Mirpur 10–11 Cluster',
    note: 'Pre-weekend household restocking surge expected Thu–Fri.',
  },
];

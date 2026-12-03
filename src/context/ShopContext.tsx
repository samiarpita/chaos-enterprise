import React, { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';
import {
  INITIAL_BATCHES,
  INITIAL_EXCHANGE_OFFERS,
  INITIAL_SHOPS,
  type ExchangeOffer,
  type ProductBatch,
  type ShopId,
  type ShopProfile,
} from '../data/mockRetailData';

interface ShopContextValue {
  isAuthenticated: boolean;
  activeShopId: ShopId;
  activeShop: ShopProfile;
  shops: Record<ShopId, ShopProfile>;
  batches: ProductBatch[];
  activeShopBatches: ProductBatch[];
  exchangeOffers: ExchangeOffer[];
  voiceDrawerOpen: boolean;
  setVoiceDrawerOpen: (open: boolean) => void;
  loginAsShop: (shopId: ShopId) => void;
  logout: () => void;
  switchShop: (shopId: ShopId) => void;
  recordSale: (batchId: string, qty: number, via?: string) => void;
  restockBatch: (batchId: string, qty: number) => void;
  applyRescueDiscount: (batchId: string, discountPct: number) => void;
  claimExpiredReturn: (batchId: string) => void;
  writeOffExpired: (batchId: string) => void;
  acceptExchangeOffer: (offerId: string) => void;
  createExchangeOffer: (batchId: string, qty: number, offerPrice: number) => void;
  addProductBatch: (input: {
    name: string;
    category: ProductBatch['category'];
    barcode: string;
    supplier: string;
    quantity: number;
    unit: string;
    purchasePrice: number;
    sellingPrice: number;
    daysUntilExpiry: number;
  }) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeShopId, setActiveShopId] = useState<ShopId>('shop-a');
  const [shops, setShops] = useState<Record<ShopId, ShopProfile>>(INITIAL_SHOPS);
  const [batches, setBatches] = useState<ProductBatch[]>(INITIAL_BATCHES);
  const [exchangeOffers, setExchangeOffers] = useState<ExchangeOffer[]>(INITIAL_EXCHANGE_OFFERS);
  const [voiceDrawerOpen, setVoiceDrawerOpen] = useState(false);

  const loginAsShop = (shopId: ShopId) => {
    setActiveShopId(shopId);
    setIsAuthenticated(true);
    toast.success(`Logged into ${shops[shopId].name} (Demo Mode)`);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const switchShop = (shopId: ShopId) => {
    setActiveShopId(shopId);
    toast(`Switched active view to ${shops[shopId].name}`, { icon: '🏪' });
  };

  const recordSale = (batchId: string, qty: number, via = 'Manual') => {
    const target = batches.find((b) => b.id === batchId);
    if (!target || qty <= 0) return;

    if (target.daysUntilExpiry <= 0) {
      toast.error(`Safety Lock: ${target.name} is expired and cannot be sold!`);
      return;
    }

    const soldQty = Math.min(target.quantity, qty);
    const revenue = soldQty * target.sellingPrice;

    setBatches((prev) =>
      prev.map((b) =>
        b.id === batchId
          ? { ...b, quantity: Math.max(0, b.quantity - soldQty) }
          : b
      )
    );

    setShops((prev) => ({
      ...prev,
      [target.shopId]: {
        ...prev[target.shopId],
        todaySalesBdt: prev[target.shopId].todaySalesBdt + revenue,
      },
    }));

    toast.success(
      `${via}: Recorded ${soldQty} ${target.unit} of ${target.name} (+৳${revenue})`
    );
  };

  const restockBatch = (batchId: string, qty: number) => {
    const target = batches.find((b) => b.id === batchId);
    if (!target || qty <= 0) return;

    setBatches((prev) =>
      prev.map((b) =>
        b.id === batchId
          ? {
              ...b,
              quantity: b.quantity + qty,
              riskLevel: b.riskType === 'Stockout' ? 'Low' : b.riskLevel,
              riskScore: b.riskType === 'Stockout' ? 25 : b.riskScore,
              estimatedLossBdt: b.riskType === 'Stockout' ? 0 : b.estimatedLossBdt,
            }
          : b
      )
    );

    toast.success(`Restocked +${qty} ${target.unit} of ${target.name}`);
  };

  const applyRescueDiscount = (batchId: string, discountPct: number) => {
    const target = batches.find((b) => b.id === batchId);
    if (!target) return;

    if (target.daysUntilExpiry <= 0) {
      toast.error('Safety Lock: Expired batches cannot be discounted for sale.');
      return;
    }

    const savedEst = Math.round(target.estimatedLossBdt * 0.72);
    setBatches((prev) =>
      prev.map((b) =>
        b.id === batchId
          ? {
              ...b,
              rescuedDiscountApplied: discountPct,
              riskLevel: 'Low',
              riskScore: Math.max(22, b.riskScore - 45),
              estimatedLossBdt: Math.max(0, b.estimatedLossBdt - savedEst),
            }
          : b
      )
    );

    setShops((prev) => ({
      ...prev,
      [target.shopId]: {
        ...prev[target.shopId],
        lossesPreventedBdt: prev[target.shopId].lossesPreventedBdt + savedEst,
      },
    }));

    toast.success(
      `Applied ${discountPct}% rescue promo on ${target.name} (~৳${savedEst} loss prevented)`
    );
  };

  const claimExpiredReturn = (batchId: string) => {
    const target = batches.find((b) => b.id === batchId);
    if (!target || target.daysUntilExpiry > 0 || target.expiredStatus !== 'Quarantined') return;

    const claimCredit = Math.round(target.quantity * target.purchasePrice * 0.7);
    setBatches((prev) =>
      prev.map((b) =>
        b.id === batchId
          ? {
              ...b,
              quantity: 0,
              expiredStatus: 'ReturnClaimed',
              estimatedLossBdt: Math.max(0, b.estimatedLossBdt - claimCredit),
            }
          : b
      )
    );

    setShops((prev) => ({
      ...prev,
      [target.shopId]: {
        ...prev[target.shopId],
        lossesPreventedBdt: prev[target.shopId].lossesPreventedBdt + claimCredit,
      },
    }));

    toast.success(
      `Return Claim #RC-${batchId} logged for ${target.supplier} (~৳${claimCredit} credit recovered)`
    );
  };

  const writeOffExpired = (batchId: string) => {
    const target = batches.find((b) => b.id === batchId);
    if (!target || target.daysUntilExpiry > 0 || target.expiredStatus !== 'Quarantined') return;

    setBatches((prev) =>
      prev.map((b) =>
        b.id === batchId
          ? {
              ...b,
              quantity: 0,
              expiredStatus: 'WrittenOff',
            }
          : b
      )
    );

    toast(
      `Safely written off ${target.name}; next reorder quantity automatically reduced.`,
      { icon: '🗑️' }
    );
  };

  const acceptExchangeOffer = (offerId: string) => {
    const offer = exchangeOffers.find((o) => o.id === offerId);
    if (!offer || offer.status !== 'Available' || offer.daysUntilExpiry <= 0) return;

    setExchangeOffers((prev) =>
      prev.map((o) => (o.id === offerId ? { ...o, status: 'Completed' } : o))
    );

    setBatches((prev) =>
      prev.map((b) => {
        if (b.id === offer.batchId) {
          return {
            ...b,
            quantity: Math.max(0, b.quantity - offer.quantity),
            riskLevel: 'Low',
            riskScore: 24,
            estimatedLossBdt: 0,
          };
        }
        if (b.shopId === offer.toShopId && b.name === offer.productName) {
          return {
            ...b,
            quantity: b.quantity + offer.quantity,
            riskLevel: 'Low',
            riskScore: 20,
            estimatedLossBdt: 0,
          };
        }
        return b;
      })
    );

    const savedValue = offer.quantity * offer.offerPricePerUnit;
    setShops((prev) => ({
      ...prev,
      [offer.fromShopId]: {
        ...prev[offer.fromShopId],
        lossesPreventedBdt: prev[offer.fromShopId].lossesPreventedBdt + savedValue,
      },
    }));

    toast.success(
      `Transfer confirmed: ${offer.quantity} ${offer.unit} moved from ${offer.fromShopName}!`
    );
  };

  const createExchangeOffer = (batchId: string, qty: number, offerPrice: number) => {
    const batch = batches.find((b) => b.id === batchId);
    if (!batch || qty <= 0 || qty > batch.quantity) return;

    if (batch.daysUntilExpiry <= 2) {
      toast.error('Safety Lock: Expired or <48h batches cannot be listed for exchange.');
      return;
    }

    const targetShopId: ShopId = batch.shopId === 'shop-a' ? 'shop-b' : 'shop-a';
    const fromShop = shops[batch.shopId];

    const newOffer: ExchangeOffer = {
      id: `EX-${Date.now().toString().slice(-4)}`,
      fromShopId: batch.shopId,
      fromShopName: fromShop.name,
      fromArea: fromShop.area.split(',')[0],
      toShopId: targetShopId,
      productName: batch.name,
      batchId: batch.id,
      quantity: qty,
      unit: batch.unit,
      offerPricePerUnit: offerPrice,
      normalWholesalePrice: batch.purchasePrice,
      daysUntilExpiry: batch.daysUntilExpiry,
      distanceKm: 0.6,
      status: 'Available',
    };

    setExchangeOffers((prev) => [newOffer, ...prev]);
    toast.success(
      `Listed ${qty} ${batch.unit} of ${batch.name} for ${shops[targetShopId].name}!`
    );
  };

  const addProductBatch = (input: {
    name: string;
    category: ProductBatch['category'];
    barcode: string;
    supplier: string;
    quantity: number;
    unit: string;
    purchasePrice: number;
    sellingPrice: number;
    daysUntilExpiry: number;
  }) => {
    const expiryDateObj = new Date(Date.now() + input.daysUntilExpiry * 86400000);
    const expiryDate = expiryDateObj.toISOString().split('T')[0];
    const isNearExpiry = input.daysUntilExpiry <= 10;

    const newBatch: ProductBatch = {
      id: `B-${Date.now().toString().slice(-3)}`,
      shopId: activeShopId,
      name: input.name,
      banglaName: input.name,
      category: input.category,
      barcode: input.barcode || '8941100999001',
      supplier: input.supplier || 'Local FMCG Distributor',
      quantity: input.quantity,
      unit: input.unit || 'units',
      purchasePrice: input.purchasePrice,
      sellingPrice: input.sellingPrice,
      expiryDate,
      daysUntilExpiry: input.daysUntilExpiry,
      dailySalesVelocity: 1.5,
      riskLevel: isNearExpiry ? 'High' : 'Low',
      riskScore: isNearExpiry ? 78 : 22,
      riskType: isNearExpiry ? 'Expiry' : 'Healthy',
      estimatedLossBdt: isNearExpiry ? Math.round(input.quantity * input.purchasePrice * 0.4) : 0,
      riskReason: isNearExpiry
        ? `Added with ${input.daysUntilExpiry} days remaining before expiry; monitor sell-through.`
        : 'Newly logged batch with healthy shelf coverage.',
    };

    setBatches((prev) => [newBatch, ...prev]);
    toast.success(`Added ${input.quantity} ${newBatch.unit} of ${input.name} to ${shops[activeShopId].name}`);
  };

  return (
    <ShopContext.Provider
      value={{
        isAuthenticated,
        activeShopId,
        activeShop: shops[activeShopId],
        shops,
        batches,
        activeShopBatches: batches.filter((b) => b.shopId === activeShopId),
        exchangeOffers,
        voiceDrawerOpen,
        setVoiceDrawerOpen,
        loginAsShop,
        logout,
        switchShop,
        recordSale,
        restockBatch,
        applyRescueDiscount,
        claimExpiredReturn,
        writeOffExpired,
        acceptExchangeOffer,
        createExchangeOffer,
        addProductBatch,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}

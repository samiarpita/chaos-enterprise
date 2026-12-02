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
  applyRescueDiscount: (batchId: string, discountPct: number) => void;
  acceptExchangeOffer: (offerId: string) => void;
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

  const applyRescueDiscount = (batchId: string, discountPct: number) => {
    const target = batches.find((b) => b.id === batchId);
    if (!target) return;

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
        applyRescueDiscount,
        acceptExchangeOffer,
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

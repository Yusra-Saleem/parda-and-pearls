"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AbayaProduct } from "@/data/catalog";

export interface BagItem {
  id: string;
  product: AbayaProduct;
  quantity: number;
}

interface StoreContextValue {
  bag: BagItem[];
  bagCount: number;
  bagSubtotalPKR: number;
  addToBag: (product: AbayaProduct, openDrawer?: boolean) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearBag: () => void;
  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  quickViewProduct: AbayaProduct | null;
  openQuickView: (product: AbayaProduct) => void;
  closeQuickView: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = "parda-pearls-bag-v2";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<AbayaProduct | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BagItem[];
        if (Array.isArray(parsed)) setBag(parsed);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // ignore storage errors
    }
  }, [bag, hydrated]);

  const addToBag = useCallback((product: AbayaProduct, openDrawer = true) => {
    setBag((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: product.id, product, quantity: 1 }];
    });
    if (openDrawer) {
      setQuickViewProduct(null);
      setIsBagOpen(true);
    }
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setBag((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearBag = useCallback(() => setBag([]), []);

  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag]);
  const bagSubtotalPKR = useMemo(
    () => bag.reduce((sum, item) => sum + item.product.pricePKR * item.quantity, 0),
    [bag]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      bag,
      bagCount,
      bagSubtotalPKR,
      addToBag,
      updateQuantity,
      removeItem,
      clearBag,
      isBagOpen,
      openBag: () => setIsBagOpen(true),
      closeBag: () => setIsBagOpen(false),
      isSearchOpen,
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      quickViewProduct,
      openQuickView: (product) => setQuickViewProduct(product),
      closeQuickView: () => setQuickViewProduct(null),
    }),
    [
      bag,
      bagCount,
      bagSubtotalPKR,
      addToBag,
      updateQuantity,
      removeItem,
      clearBag,
      isBagOpen,
      isSearchOpen,
      quickViewProduct,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

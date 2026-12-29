'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { CartLineInput, CurrencyCode } from '@/domain/types';

interface CartContextValue {
  items: CartLineInput[];
  totalUnits: number;
  currency: CurrencyCode;
  isDrawerOpen: boolean;
  toastMessage: string | null;
  setCurrency: (currency: CurrencyCode) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  dismissToast: () => void;
  upsertLines: (incoming: CartLineInput[], openAfter?: boolean) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeLine: (variantId: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'kitline_b2b_cart_v1';
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLineInput[]>([]);
  const [currency, setCurrency] = useState<CurrencyCode>('NPR');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setItems(parsed as CartLineInput[]);
        }
      }
    } catch {
      // Ignore corrupt storage payload and start with empty cart.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors.
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setIsDrawerOpen((prev) => !prev), []);
  const dismissToast = useCallback(() => setToastMessage(null), []);

  const upsertLines = useCallback((incoming: CartLineInput[], openAfter = true) => {
    const addedUnits = incoming.reduce((sum, l) => sum + Math.max(0, l.quantity), 0);
    setItems((prev) => {
      const map = new Map<string, CartLineInput>();
      for (const line of prev) {
        map.set(line.variantId, { ...line });
      }
      for (const nextLine of incoming) {
        if (nextLine.quantity <= 0) continue;
        const existing = map.get(nextLine.variantId);
        if (existing) {
          existing.quantity += nextLine.quantity;
        } else {
          map.set(nextLine.variantId, { ...nextLine });
        }
      }
      return Array.from(map.values());
    });

    if (addedUnits > 0) {
      setToastMessage(`Added ${addedUnits} pc${addedUnits === 1 ? '' : 's'} to cart`);
      if (openAfter) {
        setIsDrawerOpen(true);
      }
    }
  }, []);

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((line) => line.variantId !== variantId);
      }
      return prev.map((line) =>
        line.variantId === variantId ? { ...line, quantity } : line
      );
    });
  }, []);

  const removeLine = useCallback((variantId: string) => {
    setItems((prev) => prev.filter((line) => line.variantId !== variantId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalUnits = useMemo(
    () => items.reduce((sum, line) => sum + line.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalUnits,
      currency,
      isDrawerOpen,
      toastMessage,
      setCurrency,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      dismissToast,
      upsertLines,
      updateQuantity,
      removeLine,
      clearCart,
    }),
    [
      items,
      totalUnits,
      currency,
      isDrawerOpen,
      toastMessage,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      dismissToast,
      upsertLines,
      updateQuantity,
      removeLine,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return ctx;
}

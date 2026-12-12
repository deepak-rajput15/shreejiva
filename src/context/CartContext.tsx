"use client";

import React, {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";

export interface CartItem {
  productSlug: string;
  productName: string;
  variantId: string;
  size: string;
  sku: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "shreejiva_cart_v1";
const CART_EVENT = "shreejiva_cart_update";
const EMPTY_ITEMS: CartItem[] = [];

let lastRaw: string | null = null;
let lastParsed: CartItem[] = EMPTY_ITEMS;

function getCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === lastRaw) return lastParsed;
    lastRaw = raw;
    if (!raw) {
      lastParsed = EMPTY_ITEMS;
      return lastParsed;
    }
    const parsed = JSON.parse(raw);
    lastParsed = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return lastParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function subscribeToCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function writeCart(nextItems: CartItem[]) {
  try {
    const serialized = JSON.stringify(nextItems);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    lastRaw = serialized;
    lastParsed = nextItems;
  } catch {
    // Ignore storage quota errors
  }
  window.dispatchEvent(new Event(CART_EVENT));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerSnapshot
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addItem = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    const existing = items.find((i) => i.variantId === item.variantId);
    const next = existing
      ? items.map((i) =>
          i.variantId === item.variantId
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      : [...items, { ...item, quantity }];
    writeCart(next);
    setIsCartOpen(true);
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    if (quantity <= 0) {
      writeCart(items.filter((i) => i.variantId !== variantId));
      return;
    }
    writeCart(
      items.map((i) => (i.variantId === variantId ? { ...i, quantity } : i))
    );
  };

  const removeItem = (variantId: string) => {
    writeCart(items.filter((i) => i.variantId !== variantId));
  };

  const clearCart = () => writeCart(EMPTY_ITEMS);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}

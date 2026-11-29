"use client";

import { getProduct } from "@/data/products";
import type { CartItem } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type AddResult =
  | { ok: true }
  | { ok: false; reason: "missing" }
  | { ok: false; reason: "stock"; stock: number };

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  addItem: (productId: string, quantity?: number) => AddResult;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => AddResult;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (productId, quantity = 1) => {
        const product = getProduct(productId);
        if (!product) return { ok: false, reason: "missing" };
        const existing = get().items.find((item) => item.productId === productId);
        const nextQty = (existing?.quantity ?? 0) + quantity;
        if (nextQty > product.stock) return { ok: false, reason: "stock", stock: product.stock };
        set({
          items: existing
            ? get().items.map((item) =>
                item.productId === productId ? { ...item, quantity: nextQty } : item,
              )
            : [...get().items, { productId, quantity }],
        });
        return { ok: true };
      },
      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.productId !== productId) });
      },
      setQuantity: (productId, quantity) => {
        const product = getProduct(productId);
        if (!product) return { ok: false, reason: "missing" };
        if (quantity <= 0) {
          get().removeItem(productId);
          return { ok: true };
        }
        if (quantity > product.stock) return { ok: false, reason: "stock", stock: product.stock };
        set({
          items: get().items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item,
          ),
        });
        return { ok: true };
      },
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set({ isOpen: !get().isOpen }),
    }),
    {
      name: "apple-house-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

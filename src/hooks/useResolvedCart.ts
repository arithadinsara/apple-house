"use client";

import { getProduct } from "@/data/products";
import { cartTotals } from "@/lib/cartMath";
import { useCart } from "@/store/cart";
import type { OrderLine } from "@/types";
import { useMemo } from "react";

export function useResolvedCart() {
  const items = useCart((state) => state.items);

  return useMemo(() => {
    const lines: OrderLine[] = items.flatMap((item) => {
      const product = getProduct(item.productId);
      if (!product) return [];
      return [
        {
          productId: product.id,
          name: product.name,
          model: product.model,
          storage: product.storage,
          color: product.color,
          condition: product.condition,
          quantity: item.quantity,
          price: product.price,
        },
      ];
    });

    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      ...cartTotals(lines),
    };
  }, [items]);
}

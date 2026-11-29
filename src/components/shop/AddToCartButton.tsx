"use client";

import { flyToCart } from "@/components/cart/flyToCart";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/data/products";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { toast } from "sonner";

export function AddToCartButton({
  productId,
  quantity = 1,
  className,
  label = "Add to Cart",
  size = "default",
}: {
  productId: string;
  quantity?: number;
  className?: string;
  label?: string;
  size?: "default" | "sm" | "lg";
}) {
  const addItem = useCart((state) => state.addItem);
  const product = getProduct(productId);

  return (
    <Button
      type="button"
      size={size}
      className={cn(className)}
      disabled={!product || product.stock < 1}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        const result = addItem(productId, quantity);
        if (!result.ok && result.reason === "stock") {
          toast.error(`Only ${result.stock} in stock`);
          return;
        }
        if (!result.ok) {
          toast.error("That phone is no longer available");
          return;
        }
        flyToCart(event.currentTarget.getBoundingClientRect());
        toast.success(`${product?.name ?? "iPhone"} added to cart`);
      }}
    >
      {product && product.stock < 1 ? "Sold out" : label}
    </Button>
  );
}

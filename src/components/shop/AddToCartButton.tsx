"use client";

import { flyToCart } from "@/components/cart/flyToCart";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/config/currency";
import { getProduct } from "@/data/products";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

type Notice =
  | { kind: "added"; quantity: number }
  | { kind: "error"; message: string };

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
  const router = useRouter();
  const product = getProduct(productId);
  const [notice, setNotice] = useState<Notice | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!notice) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNotice(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [notice]);

  return (
    <>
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
            setNotice({ kind: "error", message: `Only ${result.stock} in stock.` });
            return;
          }
          if (!result.ok) {
            setNotice({ kind: "error", message: "That phone is no longer available." });
            return;
          }
          flyToCart(event.currentTarget.getBoundingClientRect());
          setNotice({ kind: "added", quantity });
        }}
      >
        {product && product.stock < 1 ? "Sold out" : label}
      </Button>
      {notice && product
        ? createPortal(
            <div className="fixed inset-0 z-[90] grid place-items-center p-4">
              <button
                type="button"
                aria-label="Close"
                className="absolute inset-0 bg-black/50"
                onClick={() => setNotice(null)}
              />
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="relative w-full max-w-md rounded-3xl bg-card p-6 shadow-card"
              >
                <h2 id={titleId} className="text-xl font-semibold tracking-tight">
                  {notice.kind === "added" ? "Added to your cart" : "Couldn't add this phone"}
                </h2>
                <div className="mt-5 flex gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt=""
                    className="h-24 w-24 shrink-0 rounded-2xl bg-muted object-contain p-2"
                  />
                  <div className="min-w-0">
                    <p className="font-medium">{product.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {product.storage} · {product.color}
                    </p>
                    {notice.kind === "added" ? (
                      <p className="mt-2 text-sm">
                        {notice.quantity} × {formatPrice(product.price)}
                      </p>
                    ) : (
                      <p className="mt-2 text-sm text-muted-foreground">{notice.message}</p>
                    )}
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
                  <Button type="button" variant="outline" onClick={() => setNotice(null)}>
                    {notice.kind === "added" ? "Continue shopping" : "Close"}
                  </Button>
                  {notice.kind === "added" && (
                    <Button
                      type="button"
                      onClick={() => {
                        setNotice(null);
                        router.push("/cart");
                      }}
                    >
                      View cart
                    </Button>
                  )}
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

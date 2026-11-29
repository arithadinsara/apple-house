"use client";

import { Button } from "@/components/ui/button";
import { formatPrice } from "@/config/currency";
import { siteConfig } from "@/config/site";
import { useCartHydrated } from "@/hooks/useCartHydrated";
import { useResolvedCart } from "@/hooks/useResolvedCart";
import { useCart } from "@/store/cart";
import { toast } from "sonner";
import Link from "next/link";

export function CartContents({ compact = false }: { compact?: boolean }) {
  const hydrated = useCartHydrated();
  const { lines, subtotal, shipping, total } = useResolvedCart();
  const setQuantity = useCart((state) => state.setQuantity);
  const removeItem = useCart((state) => state.removeItem);
  const close = useCart((state) => state.close);

  if (!hydrated) {
    return <div className="h-40 animate-pulse rounded-2xl bg-muted" aria-hidden="true" />;
  }

  if (lines.length === 0) {
    return (
      <div className="flex h-full flex-col items-start justify-center gap-4 py-10">
        <p className="text-lg font-semibold">Your cart is empty</p>
        <p className="text-sm text-muted-foreground">Find a new or certified used iPhone to get started.</p>
        <Button asChild onClick={close}>
          <Link href="/shop">Browse the shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <ul className="flex-1 space-y-4 overflow-y-auto pr-1">
        {lines.map((line) => (
          <li key={line.productId} className="flex gap-3 rounded-2xl bg-muted/70 p-3">
            <div className="min-w-0 flex-1">
              <Link href={`/product/${line.productId}`} onClick={close} className="font-medium">
                {line.model}
              </Link>
              <p className="text-sm text-muted-foreground">
                {line.storage} · {line.color} · {line.condition === "new" ? "New" : "Used"}
              </p>
              <p className="mt-1 text-sm font-semibold">{formatPrice(line.price)}</p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full bg-card"
                  aria-label={`Decrease quantity of ${line.model}`}
                  onClick={() => setQuantity(line.productId, line.quantity - 1)}
                >
                  −
                </button>
                <span className="w-6 text-center text-sm" aria-live="polite">
                  {line.quantity}
                </span>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full bg-card"
                  aria-label={`Increase quantity of ${line.model}`}
                  onClick={() => {
                    const result = setQuantity(line.productId, line.quantity + 1);
                    if (!result.ok && result.reason === "stock") toast.error(`Only ${result.stock} in stock`);
                  }}
                >
                  +
                </button>
                <button
                  type="button"
                  className="ml-auto text-sm text-muted-foreground underline-offset-4 hover:underline"
                  onClick={() => removeItem(line.productId)}
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
        <Row label="Subtotal" value={formatPrice(subtotal)} />
        <Row
          label="Shipping"
          value={shipping === 0 ? "Free" : formatPrice(shipping)}
        />
        <p className="text-xs text-muted-foreground">
          Free shipping over {formatPrice(siteConfig.freeShippingOver)}.
        </p>
        <Row label="Total" value={formatPrice(total)} strong />
        <Button asChild className="mt-3 w-full" size="lg">
          <Link href={compact ? "/cart" : "/checkout"} onClick={close}>
            {compact ? "View cart" : "Proceed to Checkout"}
          </Link>
        </Button>
        {compact && (
          <Button asChild variant="outline" className="w-full" onClick={close}>
            <Link href="/checkout">Checkout</Link>
          </Button>
        )}
      </div>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={strong ? "flex justify-between text-base font-semibold" : "flex justify-between"}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

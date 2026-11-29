"use client";

import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { useCutout } from "@/components/shop/CutoutImage";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/config/currency";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import Link from "next/link";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const [tilt, setTilt] = useState("rotateX(0deg) rotateY(0deg)");
  const [hovering, setHovering] = useState(false);
  const back = product.images[1] ?? product.image;
  const front = product.image;
  const backUrl = useCutout(back);
  const frontUrl = useCutout(front);
  const soldOut = product.stock < 1;
  const save = !soldOut && product.originalPrice && product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <article
      className="group h-full [perspective:900px]"
      onMouseMove={(event) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        setTilt(`rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-6px)`);
        setHovering(true);
      }}
      onMouseLeave={() => {
        setTilt("rotateX(0deg) rotateY(0deg)");
        setHovering(false);
      }}
    >
      <div
        className="flex h-full flex-col rounded-3xl bg-card p-4 shadow-card transition-transform duration-200"
        style={{ transform: tilt }}
      >
        <Link
          href={`/product/${product.id}`}
          className="relative block overflow-hidden rounded-[1.35rem] bg-[#0c0c0e] ring-1 ring-white/10"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(80% 62% at 50% 38%, rgba(255,255,255,0.16), rgba(255,255,255,0) 58%), radial-gradient(70% 40% at 50% 100%, rgba(0,0,0,0.55), transparent 72%)",
            }}
          />
          <Badge
            className={cn(
              "absolute left-3 top-3 z-10 px-2.5 py-1 shadow-md ring-1 ring-black/15",
              product.condition === "new"
                ? "bg-neutral-950 text-white dark:bg-neutral-950 dark:text-white"
                : "bg-amber-400 text-neutral-950 dark:bg-amber-400 dark:text-neutral-950",
            )}
          >
            {product.condition === "new" ? "New" : "Used"}
          </Badge>
          {soldOut ? (
            <Badge className="absolute right-3 top-3 z-10 bg-red-600 px-2.5 py-1 text-white shadow-md ring-1 ring-black/20">
              Sold out
            </Badge>
          ) : save > 0 ? (
            <Badge className="absolute right-3 top-3 z-10 bg-emerald-600 px-2.5 py-1 text-white shadow-md ring-1 ring-black/15 dark:bg-emerald-500 dark:text-neutral-950">
              Save {save}%
            </Badge>
          ) : null}
          {backUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={backUrl}
              alt={`${product.name} in ${product.color}, ${product.storage}, ${product.condition}, back`}
              className={cn(
                "relative z-0 aspect-[4/5] w-full object-contain p-7 drop-shadow-[0_24px_18px_rgba(0,0,0,0.55)] transition-opacity duration-300",
                hovering && frontUrl && front !== back && "opacity-0",
                soldOut && "opacity-45",
              )}
            />
          ) : (
            <div className="aspect-[4/5] w-full" />
          )}
          {frontUrl && front !== back && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={frontUrl}
              alt=""
              aria-hidden="true"
              className={cn(
                "absolute inset-0 z-0 h-full w-full object-contain p-7 drop-shadow-[0_24px_18px_rgba(0,0,0,0.55)] transition-opacity duration-300",
                hovering && !soldOut && "opacity-100",
                !hovering && "opacity-0",
                soldOut && hovering && "opacity-45",
              )}
            />
          )}
        </Link>
        <div className="mt-4 flex flex-1 flex-col">
          <Link href={`/product/${product.id}`} className="text-base font-semibold tracking-tight">
            {product.name}
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">
            {product.storage} · {product.color}
          </p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-lg font-semibold">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <p
            className={cn(
              "mt-1 min-h-4 text-xs text-muted-foreground",
              !(product.condition === "used" && product.batteryHealth) && "invisible",
            )}
            aria-hidden={!(product.condition === "used" && product.batteryHealth)}
          >
            {product.condition === "used" && product.batteryHealth
              ? `Battery health ${product.batteryHealth}%`
              : "Battery health"}
          </p>
          <AddToCartButton productId={product.id} className="mt-4 w-full" />
        </div>
      </div>
    </article>
  );
}

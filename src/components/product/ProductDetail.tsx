"use client";

import { Container } from "@/components/layout/Container";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/config/currency";
import { siteConfig } from "@/config/site";
import { getProduct, getSiblings } from "@/data/products";
import { cn, unique } from "@/lib/utils";
import type { Condition } from "@/types";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCart } from "@/store/cart";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const SpinViewer = dynamic(() => import("@/components/product/SpinViewer").then((mod) => mod.SpinViewer), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-3xl bg-muted" />,
});

export function ProductDetail({ productId }: { productId: string }) {
  const router = useRouter();
  const addItem = useCart((state) => state.addItem);
  const product = getProduct(productId);
  const [quantity, setQuantity] = useState(1);
  const [photo, setPhoto] = useState(1);
  const [spinning, setSpinning] = useState(false);

  const siblings = useMemo(() => (product ? getSiblings(product.model) : []), [product]);

  if (!product) {
    return (
      <Container className="py-24">
        <p>We couldn&apos;t find that phone.</p>
      </Container>
    );
  }

  const storages = unique(siblings.map((item) => item.storage));
  const colors = unique(siblings.map((item) => item.color));
  const conditions = unique(siblings.map((item) => item.condition));
  const months = siteConfig.warrantyMonths[product.condition];

  function choose(next: { storage?: string; color?: string; condition?: Condition }) {
    const storage = next.storage ?? product!.storage;
    const color = next.color ?? product!.color;
    const condition = next.condition ?? product!.condition;
    const exact = siblings.find(
      (item) => item.storage === storage && item.color === color && item.condition === condition,
    );
    const fallback =
      exact ||
      siblings.find((item) => item.storage === storage && item.condition === condition) ||
      siblings.find((item) => item.color === color && item.condition === condition) ||
      siblings.find((item) => item.condition === condition) ||
      siblings[0];
    if (!fallback) return;
    if (!exact) toast.message("That exact combination isn't in stock. Showing the closest match.");
    setQuantity(1);
    setPhoto(1);
    router.push(`/product/${fallback.id}`, { scroll: false });
  }

  return (
    <Container className="pb-12 pt-24 lg:pb-16">
      <nav className="text-sm text-muted-foreground">
        <Link href="/shop" className="hover:text-foreground">
          Shop
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{product.name}</span>
      </nav>

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[4/5] overflow-visible rounded-[2rem] bg-muted">
            {spinning ? (
              <SpinViewer front={product.images[0] ?? product.image} back={product.images[1] ?? product.image} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.images[photo] ?? product.image}
                alt={`${product.name} ${product.color} ${photo === 1 ? "back" : "front"}`}
                className="h-full w-full object-contain p-8"
              />
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {product.images.map((src, index) => (
              <button
                key={src}
                type="button"
                aria-label={index === 0 ? "Show front" : "Show back"}
                aria-pressed={!spinning && photo === index}
                onClick={() => {
                  setSpinning(false);
                  setPhoto(index);
                }}
                className={cn(
                  "h-16 w-16 overflow-hidden rounded-2xl border bg-muted",
                  !spinning && photo === index ? "border-foreground" : "border-transparent",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-contain p-1" />
              </button>
            ))}
            <button
              type="button"
              aria-pressed={spinning}
              onClick={() => setSpinning(true)}
              className={cn(
                "h-16 rounded-2xl border px-4 text-sm font-medium",
                spinning ? "border-foreground" : "border-border",
              )}
            >
              360° view
            </button>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            <Badge variant={product.condition === "new" ? "default" : "warning"}>
              {product.condition === "new" ? "New" : "Used"}
            </Badge>
            {product.stock < 1 && <Badge className="bg-red-600 text-white">Sold out</Badge>}
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">{product.name}</h1>
          <p className="mt-2 text-muted-foreground">
            {product.storage} · {product.color}
          </p>
          <div className="mt-5 flex items-baseline gap-3">
            <p className="text-3xl font-semibold">{formatPrice(product.price)}</p>
            {product.originalPrice && product.originalPrice > product.price && (
              <p className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</p>
            )}
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">{product.description}</p>

          <fieldset className="mt-8">
            <legend className="text-sm font-medium">Condition</legend>
            <div className="mt-2 flex gap-2">
              {conditions.map((condition) => (
                <Choice
                  key={condition}
                  pressed={product.condition === condition}
                  onClick={() => choose({ condition })}
                  label={condition === "new" ? "New" : "Used"}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium">Storage</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {storages.map((storage) => (
                <Choice
                  key={storage}
                  pressed={product.storage === storage}
                  onClick={() => choose({ storage })}
                  label={storage}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium">Finish</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {colors.map((color) => {
                const swatch = siblings.find((item) => item.color === color);
                return (
                  <button
                    key={color}
                    type="button"
                    aria-pressed={product.color === color}
                    aria-label={color}
                    title={color}
                    onClick={() => choose({ color })}
                    className={cn(
                      "h-9 w-9 rounded-full border border-black/10 ring-offset-2 ring-offset-background",
                      product.color === color && "ring-2 ring-foreground",
                    )}
                    style={{ background: swatch?.colorHex ?? "#999" }}
                  />
                );
              })}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{product.color}</p>
          </fieldset>

          {product.condition === "used" && product.batteryHealth && (
            <div className="mt-6">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Battery health</span>
                <span>{product.batteryHealth}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${product.batteryHealth}%` }} />
              </div>
            </div>
          )}

          <div className="mt-6 rounded-2xl bg-muted p-4 text-sm leading-6">
            <p className="font-medium">{months}-month Apple House warranty</p>
            <p className="text-muted-foreground">
              {product.condition === "used"
                ? "Fully tested: display, cameras, Face ID, speakers, buttons, and battery."
                : "Factory sealed or brand new, inspected before it ships."}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-full bg-muted p-1" aria-label="Quantity">
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-full"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              >
                −
              </button>
              <span className="w-8 text-center text-sm">{quantity}</span>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-full"
                aria-label="Increase quantity"
                disabled={product.stock < 1}
                onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}
              >
                +
              </button>
            </div>
            <p className="text-sm text-muted-foreground">
              {product.stock < 1 ? "Sold out" : `${product.stock} available`}
            </p>
          </div>

          <AddToCartButton productId={product.id} quantity={quantity} className="mt-5 w-full" size="lg" label="Add to Cart" />
          <Button
            type="button"
            variant="outline"
            className="mt-3 w-full"
            size="lg"
            disabled={product.stock < 1}
            onClick={() => {
              const result = addItem(product.id, quantity);
              if (!result.ok && result.reason === "stock") {
                toast.error(`Only ${result.stock} in stock`);
                return;
              }
              if (!result.ok) {
                toast.error("That phone is no longer available");
                return;
              }
              router.push("/checkout");
            }}
          >
            Buy now
          </Button>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Specifications</h2>
        <dl className="mt-4 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {Object.entries(product.specs).map(([key, value]) => (
            <div key={key} className="bg-card px-5 py-4">
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{key}</dt>
              <dd className="mt-1 text-sm">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Container>
  );
}

function Choice({ pressed, onClick, label }: { pressed: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "h-10 rounded-full px-4 text-sm",
        pressed ? "bg-foreground text-background" : "bg-muted text-foreground",
      )}
    >
      {label}
    </button>
  );
}

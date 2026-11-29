"use client";

import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/shop/ProductCard";
import { Input } from "@/components/ui/input";
import { MODEL_ORDER } from "@/data/models";
import { priceBounds, products, storageOptions } from "@/data/products";
import { filterProducts } from "@/lib/filterProducts";
import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, type ReactNode } from "react";

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "newest", label: "Newest" },
];

export function ShopExplorer() {
  const params = useSearchParams();
  const router = useRouter();

  const query = useMemo(
    () => ({
      q: params.get("q") ?? "",
      condition: params.get("condition") ?? "",
      model: params.get("model") ?? "",
      storage: params.get("storage") ?? "",
      min: params.get("min") ? Number(params.get("min")) : undefined,
      max: params.get("max") ? Number(params.get("max")) : undefined,
      sort: params.get("sort") ?? "featured",
    }),
    [params],
  );

  const results = useMemo(() => filterProducts(products, query), [query]);

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    const search = next.toString();
    router.replace(search ? `/shop?${search}` : "/shop", { scroll: false });
  }

  const active =
    Boolean(query.q || query.condition || query.model || query.storage || query.min || query.max || (query.sort && query.sort !== "featured"));

  return (
    <Container className="pb-12 pt-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Shop iPhones</h1>
        <p className="mt-3 text-muted-foreground">
          Brand new and certified used, from the 11 Pro through the 15 Pro Max.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-card p-4 shadow-card lg:p-6">
        <label className="block">
          <span className="sr-only">Search phones</span>
          <Input
            value={query.q}
            onChange={(event) => update("q", event.target.value)}
            placeholder="Search model, color, or storage"
            aria-label="Search phones"
          />
        </label>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Condition">
          {[
            { id: "", label: "All" },
            { id: "new", label: "New" },
            { id: "used", label: "Used" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={(query.condition || "") === item.id}
              onClick={() => update("condition", item.id)}
              className={cn(
                "h-10 rounded-full px-4 text-sm",
                (query.condition || "") === item.id ? "bg-foreground text-background" : "bg-muted text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Model">
          <FilterChip active={!query.model} onClick={() => update("model", "")}>
            All models
          </FilterChip>
          {MODEL_ORDER.map((model) => (
            <FilterChip key={model} active={query.model === model} onClick={() => update("model", model)}>
              {model.replace("iPhone ", "")}
            </FilterChip>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-sm">
            <span className="mb-1.5 block text-muted-foreground">Storage</span>
            <select
              className="h-11 w-full rounded-xl border border-input bg-card px-3 text-sm"
              value={query.storage}
              onChange={(event) => update("storage", event.target.value)}
              aria-label="Filter by storage"
            >
              <option value="">Any storage</option>
              {storageOptions.map((storage) => (
                <option key={storage} value={storage}>
                  {storage}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block text-muted-foreground">Min price</span>
            <Input
              type="number"
              min={priceBounds.min}
              max={priceBounds.max}
              value={query.min ?? ""}
              placeholder={String(priceBounds.min)}
              onChange={(event) => update("min", event.target.value)}
              aria-label="Minimum price"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block text-muted-foreground">Max price</span>
            <Input
              type="number"
              min={priceBounds.min}
              max={priceBounds.max}
              value={query.max ?? ""}
              placeholder={String(priceBounds.max)}
              onChange={(event) => update("max", event.target.value)}
              aria-label="Maximum price"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block text-muted-foreground">Sort</span>
            <select
              className="h-11 w-full rounded-xl border border-input bg-card px-3 text-sm"
              value={query.sort}
              onChange={(event) => update("sort", event.target.value)}
              aria-label="Sort products"
            >
              {sorts.map((sort) => (
                <option key={sort.id} value={sort.id}>
                  {sort.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <p>
            {results.length} {results.length === 1 ? "phone" : "phones"}
          </p>
          {active && (
            <button type="button" className="underline-offset-4 hover:underline" onClick={() => router.replace("/shop")}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      {results.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">No phones match those filters. Try clearing one.</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </Container>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-10 shrink-0 rounded-full px-4 text-sm",
        active ? "bg-foreground text-background" : "bg-muted text-foreground",
      )}
    >
      {children}
    </button>
  );
}

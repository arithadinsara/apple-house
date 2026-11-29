import type { Product } from "@/types";

export type ProductQuery = {
  q?: string;
  condition?: string;
  model?: string;
  storage?: string;
  min?: number;
  max?: number;
  sort?: string;
};

export function filterProducts(list: Product[], query: ProductQuery) {
  const term = query.q?.trim().toLowerCase();

  const filtered = list.filter((product) => {
    if ((query.condition === "new" || query.condition === "used") && product.condition !== query.condition) {
      return false;
    }
    if (query.model && product.model !== query.model) return false;
    if (query.storage && product.storage !== query.storage) return false;
    if (query.min != null && !Number.isNaN(query.min) && product.price < query.min) return false;
    if (query.max != null && !Number.isNaN(query.max) && product.price > query.max) return false;
    if (term) {
      const haystack = `${product.name} ${product.model} ${product.color} ${product.storage} ${product.condition}`.toLowerCase();
      if (!haystack.includes(term)) return false;
    }
    return true;
  });

  if (query.sort === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (query.sort === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  if (query.sort === "newest") {
    return [...filtered].sort((a, b) => b.year - a.year || b.price - a.price);
  }
  return filtered;
}

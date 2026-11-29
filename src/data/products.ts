/**
 * Product catalog.
 *
 * To add a phone: append a seed below, add the finish in src/data/looks.ts,
 * and put front and back photos in public/images as
 * `{model}-{color}.jpg` and `{model}-{color}-back.jpg` (slugified).
 */
import { findLook } from "@/data/looks";
import { getModelProfile } from "@/data/models";
import { slugify } from "@/lib/utils";
import type { Condition, Product } from "@/types";

type Seed = {
  model: string;
  condition: Condition;
  storage: string;
  color: string;
  price: number;
  batteryHealth?: number;
  featured?: boolean;
};

const seeds: Seed[] = [
  { model: "iPhone 15 Pro", condition: "new", storage: "128GB", color: "Natural Titanium", price: 269900, featured: true },
  { model: "iPhone 15 Pro", condition: "new", storage: "256GB", color: "Blue Titanium", price: 289900, featured: true },
  { model: "iPhone 15 Pro", condition: "new", storage: "512GB", color: "Black Titanium", price: 319900 },
  { model: "iPhone 15 Pro", condition: "new", storage: "1TB", color: "White Titanium", price: 349900 },
  { model: "iPhone 15 Pro", condition: "used", storage: "128GB", color: "Natural Titanium", price: 204900, batteryHealth: 91 },
  { model: "iPhone 15 Pro", condition: "used", storage: "256GB", color: "Blue Titanium", price: 224900, batteryHealth: 88, featured: true },
  { model: "iPhone 15 Pro", condition: "used", storage: "512GB", color: "White Titanium", price: 249900, batteryHealth: 85 },

  { model: "iPhone 15 Pro Max", condition: "new", storage: "256GB", color: "Natural Titanium", price: 329900, featured: true },
  { model: "iPhone 15 Pro Max", condition: "new", storage: "512GB", color: "Blue Titanium", price: 359900 },
  { model: "iPhone 15 Pro Max", condition: "new", storage: "1TB", color: "Black Titanium", price: 389900 },
  { model: "iPhone 15 Pro Max", condition: "used", storage: "256GB", color: "White Titanium", price: 244900, batteryHealth: 90 },
  { model: "iPhone 15 Pro Max", condition: "used", storage: "512GB", color: "Natural Titanium", price: 269900, batteryHealth: 87 },
  { model: "iPhone 15 Pro Max", condition: "used", storage: "256GB", color: "Blue Titanium", price: 234900, batteryHealth: 84 },

  { model: "iPhone 14 Pro", condition: "new", storage: "128GB", color: "Deep Purple", price: 219900, featured: true },
  { model: "iPhone 14 Pro", condition: "new", storage: "256GB", color: "Gold", price: 239900 },
  { model: "iPhone 14 Pro", condition: "new", storage: "512GB", color: "Space Black", price: 264900 },
  { model: "iPhone 14 Pro", condition: "used", storage: "128GB", color: "Silver", price: 169900, batteryHealth: 88 },
  { model: "iPhone 14 Pro", condition: "used", storage: "256GB", color: "Deep Purple", price: 184900, batteryHealth: 83, featured: true },

  { model: "iPhone 14 Pro Max", condition: "new", storage: "128GB", color: "Gold", price: 239900 },
  { model: "iPhone 14 Pro Max", condition: "new", storage: "256GB", color: "Space Black", price: 259900, featured: true },
  { model: "iPhone 14 Pro Max", condition: "new", storage: "1TB", color: "Deep Purple", price: 309900 },
  { model: "iPhone 14 Pro Max", condition: "used", storage: "256GB", color: "Gold", price: 214900, batteryHealth: 86 },
  { model: "iPhone 14 Pro Max", condition: "used", storage: "128GB", color: "Silver", price: 199900, batteryHealth: 90 },

  { model: "iPhone 13 Pro", condition: "new", storage: "128GB", color: "Sierra Blue", price: 174900 },
  { model: "iPhone 13 Pro", condition: "new", storage: "256GB", color: "Alpine Green", price: 189900 },
  { model: "iPhone 13 Pro", condition: "new", storage: "512GB", color: "Graphite", price: 204900 },
  { model: "iPhone 13 Pro", condition: "used", storage: "128GB", color: "Sierra Blue", price: 134900, batteryHealth: 87, featured: true },
  { model: "iPhone 13 Pro", condition: "used", storage: "256GB", color: "Gold", price: 144900, batteryHealth: 81 },

  { model: "iPhone 13 Pro Max", condition: "new", storage: "128GB", color: "Graphite", price: 194900 },
  { model: "iPhone 13 Pro Max", condition: "new", storage: "256GB", color: "Sierra Blue", price: 209900, featured: true },
  { model: "iPhone 13 Pro Max", condition: "used", storage: "128GB", color: "Gold", price: 154900, batteryHealth: 86 },
  { model: "iPhone 13 Pro Max", condition: "used", storage: "512GB", color: "Alpine Green", price: 174900, batteryHealth: 80 },

  { model: "iPhone 12 Pro", condition: "new", storage: "128GB", color: "Pacific Blue", price: 149900 },
  { model: "iPhone 12 Pro", condition: "new", storage: "256GB", color: "Gold", price: 159900 },
  { model: "iPhone 12 Pro", condition: "used", storage: "128GB", color: "Graphite", price: 114900, batteryHealth: 84 },
  { model: "iPhone 12 Pro", condition: "used", storage: "256GB", color: "Silver", price: 119900, batteryHealth: 78 },

  { model: "iPhone 12 Pro Max", condition: "new", storage: "128GB", color: "Silver", price: 164900 },
  { model: "iPhone 12 Pro Max", condition: "new", storage: "256GB", color: "Pacific Blue", price: 174900 },
  { model: "iPhone 12 Pro Max", condition: "used", storage: "128GB", color: "Gold", price: 129900, batteryHealth: 82, featured: true },
  { model: "iPhone 12 Pro Max", condition: "used", storage: "512GB", color: "Graphite", price: 139900, batteryHealth: 76 },

  { model: "iPhone 11 Pro", condition: "new", storage: "256GB", color: "Midnight Green", price: 109900, featured: true },
  { model: "iPhone 11 Pro", condition: "new", storage: "512GB", color: "Space Gray", price: 119900 },
  { model: "iPhone 11 Pro", condition: "used", storage: "256GB", color: "Gold", price: 79900, batteryHealth: 81, featured: true },
  { model: "iPhone 11 Pro", condition: "used", storage: "512GB", color: "Silver", price: 84900, batteryHealth: 75 },

  { model: "iPhone 11 Pro Max", condition: "new", storage: "256GB", color: "Midnight Green", price: 119900 },
  { model: "iPhone 11 Pro Max", condition: "new", storage: "512GB", color: "Space Gray", price: 129900 },
  { model: "iPhone 11 Pro Max", condition: "used", storage: "256GB", color: "Silver", price: 89900, batteryHealth: 80 },
  { model: "iPhone 11 Pro Max", condition: "used", storage: "512GB", color: "Gold", price: 94900, batteryHealth: 73 },
];

function stockFor(id: string) {
  return id === "iphone-11-pro-used-256gb-gold" ? 1 : 0;
}

function describe(seed: Seed) {
  const state = seed.condition === "new" ? "Brand new" : "Certified pre-owned";
  const battery =
    seed.condition === "used" && seed.batteryHealth
      ? ` Battery health is ${seed.batteryHealth}%.`
      : "";
  return `${state} ${seed.model} in ${seed.color} with ${seed.storage} of storage. Inspected by Apple House, unlocked, and ready to ship with our warranty.${battery}`;
}

function build(seed: Seed, originalPrice?: number): Product {
  const profile = getModelProfile(seed.model);
  const look = findLook(seed.model, seed.color);
  const id = slugify(`${seed.model} ${seed.condition} ${seed.storage} ${seed.color}`);
  const imageBase = slugify(`${seed.model} ${seed.color}`);
  const image = `/images/${imageBase}.jpg`;

  return {
    id,
    name: seed.model,
    model: seed.model,
    condition: seed.condition,
    storage: seed.storage,
    color: seed.color,
    colorHex: look?.hex ?? "#8e8e93",
    price: seed.price,
    originalPrice,
    batteryHealth: seed.batteryHealth,
    stock: stockFor(id),
    image,
    images: [image, `/images/${imageBase}-back.jpg`],
    description: describe(seed),
    year: profile?.year ?? look?.year ?? 2020,
    featured: seed.featured,
    specs: {
      Display: profile?.display ?? "Super Retina XDR",
      Chip: profile?.chip ?? "Apple silicon",
      Camera: profile?.camera ?? "Pro camera system",
      "Video playback": profile?.battery ?? "All-day battery",
      Video: profile?.video ?? "4K video",
      Resistance: profile?.resistance ?? "IP68",
      Design: profile?.material ?? "Glass and metal",
      Connector: profile?.connector ?? "Lightning",
      Storage: seed.storage,
      Finish: seed.color,
      Condition: seed.condition === "new" ? "Brand new" : "Certified pre-owned",
    },
  };
}

function withComparePrices(list: Seed[]) {
  return list.map((seed) => {
    if (seed.condition !== "used") return build(seed);
    const newer = list.find(
      (other) =>
        other.condition === "new" &&
        other.model === seed.model &&
        other.storage === seed.storage,
    );
    const original = newer?.price ?? Math.round(seed.price * 1.35);
    return build(seed, original > seed.price ? original : undefined);
  });
}

export const products: Product[] = withComparePrices(seeds);

const byId = new Map(products.map((product) => [product.id, product]));

export function getProduct(id: string) {
  return byId.get(id);
}

export function getFeatured() {
  return products.filter((product) => product.featured);
}

export function getSiblings(model: string) {
  return products.filter((product) => product.model === model);
}

export const storageOptions = ["128GB", "256GB", "512GB", "1TB"] as const;

export const priceBounds = {
  min: Math.min(...products.map((product) => product.price)),
  max: Math.max(...products.map((product) => product.price)),
};

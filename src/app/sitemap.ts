import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/shop", "/about", "/contact", "/cart", "/checkout"].map((path) => ({
    url: `${siteConfig.url}${path || "/"}`,
    lastModified: now,
  }));

  const productRoutes = products.map((product) => ({
    url: `${siteConfig.url}/product/${product.id}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...productRoutes];
}

import { ProductDetail } from "@/components/product/ProductDetail";
import { currencyConfig } from "@/config/currency";
import { getProduct, products } from "@/data/products";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const product = getProduct(params.id);
  if (!product) return { title: "Phone" };
  const condition = product.condition === "new" ? "New" : "Used";
  const title = `${product.name} ${product.storage} ${condition}`;
  return {
    title,
    description: product.description,
    openGraph: {
      title,
      description: product.description,
      images: [{ url: product.image, alt: `${product.name} in ${product.color}` }],
    },
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} ${product.storage}`,
    description: product.description,
    image: product.image,
    color: product.color,
    brand: { "@type": "Brand", name: "Apple" },
    offers: {
      "@type": "Offer",
      priceCurrency: currencyConfig.code,
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition:
        product.condition === "new" ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail productId={product.id} />
    </>
  );
}

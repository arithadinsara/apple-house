import { ShopExplorer } from "@/components/shop/ShopExplorer";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse brand new and certified used iPhones from the 11 Pro to the 15 Pro Max.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-28">
          <div className="h-10 w-48 animate-pulse rounded-full bg-muted" />
          <div className="mt-8 h-48 animate-pulse rounded-3xl bg-muted" />
        </div>
      }
    >
      <ShopExplorer />
    </Suspense>
  );
}

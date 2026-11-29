"use client";

import { useCart } from "@/store/cart";
import { useEffect, useState } from "react";

/** True after the persisted cart has been read from localStorage. */
export function useCartHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(useCart.persist.hasHydrated());
    return useCart.persist.onFinishHydration(() => setHydrated(true));
  }, []);

  return hydrated;
}

import { lastOrderStorageKey } from "@/config/site";
import type { StoredOrder } from "@/types";

export function makeOrderId() {
  return `AH-${Date.now().toString(36).toUpperCase()}`;
}

export function rememberOrder(order: StoredOrder) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(lastOrderStorageKey, JSON.stringify(order));
}

export function readLastOrder(): StoredOrder | null {
  if (typeof window === "undefined") return null;
  const raw = window.sessionStorage.getItem(lastOrderStorageKey);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredOrder;
  } catch {
    return null;
  }
}

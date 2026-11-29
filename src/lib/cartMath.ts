import { siteConfig } from "@/config/site";

export function cartTotals(lines: { price: number; quantity: number }[]) {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const shipping =
    subtotal === 0 ? 0 : subtotal >= siteConfig.freeShippingOver ? 0 : siteConfig.shippingFlat;
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
  };
}

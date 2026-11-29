/**
 * Store currency. Prices in src/data/products.ts are Sri Lankan rupees.
 * PayPal uses the same currency code.
 */
export const currencyConfig = {
  code: "LKR",
  locale: "en-LK",
} as const;

export function formatPrice(amount: number) {
  const formatted = new Intl.NumberFormat(currencyConfig.locale, {
    maximumFractionDigits: 0,
  }).format(amount);
  return `LKR ${formatted}`;
}

export const siteConfig = {
  name: "Apple House By Aritha",
  shortName: "Apple House",
  tagline: "Premium Apple Devices, New & Used",
  description:
    "Apple House By Aritha is an independent shop for brand new and certified pre-owned iPhones, from the iPhone 11 Pro to the iPhone 15 Pro Max. Every device is tested and covered by our warranty.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Digits only, international format. Override with NEXT_PUBLIC_WHATSAPP_NUMBER. */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94770000000",
  email: "apple-house-by-aritha@gmail.com",
  shippingFlat: 1500,
  freeShippingOver: 200000,
  warrantyMonths: {
    new: 12,
    used: 6,
  },
} as const;

export const introStorageKey = "apple-house-intro-seen";
export const lastOrderStorageKey = "apple-house-last-order";

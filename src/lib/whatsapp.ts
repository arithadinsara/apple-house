import { formatPrice } from "@/config/currency";
import { siteConfig } from "@/config/site";
import type { OrderLine, ShippingDetails } from "@/types";

export function whatsappHref(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function greetingMessage() {
  return `Hello ${siteConfig.name}, I have a question about your iPhones.`;
}

export function orderMessage(input: {
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  customer?: Partial<ShippingDetails>;
}) {
  const itemLines = input.lines
    .map((line) => {
      const condition = line.condition === "new" ? "New" : "Used";
      return `• ${line.model} ${line.storage} ${line.color} (${condition}) x${line.quantity} — ${formatPrice(line.price * line.quantity)}`;
    })
    .join("\n");

  const who = [
    input.customer?.name && `Name: ${input.customer.name}`,
    input.customer?.phone && `Phone: ${input.customer.phone}`,
    input.customer?.city && `City: ${input.customer.city}`,
  ]
    .filter(Boolean)
    .join("\n");

  return [
    `Hello ${siteConfig.name}, I would like to place an order:`,
    "",
    itemLines || "• (no items yet)",
    "",
    `Subtotal: ${formatPrice(input.subtotal)}`,
    `Shipping: ${input.shipping === 0 ? "Free" : formatPrice(input.shipping)}`,
    `Total: ${formatPrice(input.total)}`,
    who ? `\n${who}` : "",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

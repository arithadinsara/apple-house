"use client";

import { ENABLE_CARD_PAYMENTS } from "@/config/payments";

/**
 * Stripe plug-in point.
 * When ENABLE_CARD_PAYMENTS is true, mount Stripe Elements inside #stripe-card-slot
 * and call your route handler to create a PaymentIntent for the cart total.
 */
export function CardPaymentSlot() {
  if (!ENABLE_CARD_PAYMENTS) return null;

  return (
    <div className="rounded-2xl border border-dashed border-border p-4">
      <p className="text-sm font-medium">Card payments are switched on</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Connect Stripe by rendering Elements in the slot below. This placeholder does not charge a card.
      </p>
      <div id="stripe-card-slot" className="mt-4 min-h-12 rounded-xl bg-muted" />
    </div>
  );
}

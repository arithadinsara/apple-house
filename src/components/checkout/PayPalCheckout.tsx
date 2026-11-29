"use client";

import { currencyConfig } from "@/config/currency";
import { ENABLE_PAYPAL_PAYMENTS } from "@/config/payments";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { toast } from "sonner";

/**
 * Full PayPal Smart Buttons flow. Rendered only when ENABLE_PAYPAL_PAYMENTS is true.
 * Sandbox vs live is decided by the Client ID in NEXT_PUBLIC_PAYPAL_CLIENT_ID.
 */
export function PayPalCheckout({
  amount,
  onSuccess,
  ensureShipping,
}: {
  amount: number;
  onSuccess: (paypalOrderId: string) => void;
  ensureShipping: () => Promise<boolean>;
}) {
  if (!ENABLE_PAYPAL_PAYMENTS) return null;

  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  if (!clientId) {
    return (
      <p className="text-sm text-amber-800 dark:text-amber-200">
        PayPal is enabled, but NEXT_PUBLIC_PAYPAL_CLIENT_ID is missing from .env.local.
      </p>
    );
  }

  return (
    <PayPalScriptProvider
      options={{
        clientId,
        currency: currencyConfig.code,
        intent: "capture",
        components: "buttons",
      }}
    >
      <PayPalButtons
        style={{ layout: "vertical", shape: "pill", label: "pay" }}
        forceReRender={[amount, currencyConfig.code]}
        createOrder={async (_data, actions) => {
          const ready = await ensureShipping();
          if (!ready) {
            toast.error("Please complete your shipping details before paying.");
            throw new Error("Shipping details are incomplete");
          }
          if (!actions.order) throw new Error("PayPal is unavailable");
          return actions.order.create({
            intent: "CAPTURE",
            purchase_units: [
              {
                description: "Apple House By Aritha order",
                amount: {
                  currency_code: currencyConfig.code,
                  value: amount.toFixed(2),
                },
              },
            ],
          });
        }}
        onApprove={async (data, actions) => {
          try {
            const details = await actions.order?.capture();
            const id = details?.id || data.orderID;
            if (!id) throw new Error("Missing PayPal order id");
            onSuccess(id);
          } catch {
            toast.error("PayPal could not capture the payment. You have not been charged twice — check your PayPal activity.");
          }
        }}
        onCancel={() => {
          toast.message("PayPal checkout was cancelled.");
        }}
        onError={() => {
          toast.error("PayPal could not complete the payment. Please try again.");
        }}
      />
    </PayPalScriptProvider>
  );
}

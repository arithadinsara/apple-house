"use client";

import { CardPaymentSlot } from "@/components/checkout/CardPaymentSlot";
import { AmexMark, MastercardMark, PayPalMark, RakutenPayMark, VisaMark } from "@/components/icons/PaymentMarks";
import { Button } from "@/components/ui/button";
import { ENABLE_CARD_PAYMENTS, ENABLE_PAYPAL_PAYMENTS, SHOW_RAKUTEN_PAY } from "@/config/payments";
import { orderMessage, whatsappHref } from "@/lib/whatsapp";
import type { OrderLine, ShippingDetails } from "@/types";
import { MessageCircle } from "lucide-react";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";

const PayPalLive = dynamic(() => import("@/components/checkout/PayPalCheckout").then((mod) => mod.PayPalCheckout), {
  ssr: false,
  loading: () => <div className="h-12 animate-pulse rounded-full bg-muted" />,
});

export function PaymentSection({
  amount,
  lines,
  totals,
  customer,
  ensureShipping,
  onPayPalSuccess,
}: {
  amount: number;
  lines: OrderLine[];
  totals: { subtotal: number; shipping: number; total: number };
  customer?: Partial<ShippingDetails>;
  ensureShipping: () => Promise<ShippingDetails | null>;
  onPayPalSuccess: (paypalOrderId: string) => void;
}) {
  const paymentsOpen = ENABLE_CARD_PAYMENTS || ENABLE_PAYPAL_PAYMENTS;
  const whatsappUrl = whatsappHref(orderMessage({ lines, ...totals, customer }));

  return (
    <section className="space-y-4" aria-labelledby="payment-heading">
      <h2 id="payment-heading" className="text-xl font-semibold tracking-tight">
        Payment
      </h2>

      {ENABLE_CARD_PAYMENTS ? (
        <CardPaymentSlot />
      ) : (
        <DisabledMethod title="Credit / Debit Card" detail="Visa, Mastercard, and American Express">
          <div className="mt-4 flex items-center gap-4 text-muted-foreground">
            <VisaMark className="h-4 w-12" />
            <MastercardMark className="h-6 w-10" />
            <AmexMark className="h-4 w-14" />
          </div>
        </DisabledMethod>
      )}

      {ENABLE_PAYPAL_PAYMENTS ? (
        <PayPalLive
          amount={amount}
          ensureShipping={async () => (await ensureShipping()) !== null}
          onSuccess={onPayPalSuccess}
        />
      ) : (
        <DisabledMethod title="PayPal" detail="Pay with your PayPal balance or linked card">
          <PayPalMark className="mt-4 h-6 w-24 text-[#9aa0a6]" />
        </DisabledMethod>
      )}

      {SHOW_RAKUTEN_PAY && <RakutenPayOption country={customer?.country} />}

      {!paymentsOpen && (
        <div
          role="status"
          className="rounded-3xl border border-amber-300 bg-amber-50 px-5 py-4 text-amber-950 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-100"
        >
          <p className="font-medium">
            Online payments are temporarily unavailable. Please check back soon or contact us on WhatsApp to place your order.
          </p>
          <Button asChild className="mt-4 bg-[#25D366] text-white hover:bg-[#1ebe5d]">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Contact us on WhatsApp
            </a>
          </Button>
        </div>
      )}

      <Button type="button" className="w-full" size="lg" disabled>
        Place Order
      </Button>
      {!paymentsOpen && (
        <p className="text-xs text-muted-foreground">
          Place Order stays off. Rakuten Pay is a notice for Japan orders and does not take payment on this page.
        </p>
      )}
      {ENABLE_CARD_PAYMENTS && (
        <p className="text-xs text-muted-foreground">
          Card checkout stays disabled until Stripe is connected inside CardPaymentSlot.
        </p>
      )}
      {ENABLE_PAYPAL_PAYMENTS && (
        <p className="text-xs text-muted-foreground">Use the PayPal button to pay. It captures the order and opens the receipt.</p>
      )}
    </section>
  );
}

function isJapan(country?: string) {
  const value = country?.trim().toLowerCase() ?? "";
  return value === "japan" || value === "jp" || value === "日本";
}

function RakutenPayOption({ country }: { country?: string }) {
  const countryEntered = Boolean(country?.trim());
  const japanOrder = isJapan(country);

  return (
    <div className="rounded-3xl border border-[#BF0000]/35 bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-medium">Rakuten Pay</p>
          <p className="text-sm text-muted-foreground">Japan payments with a Rakuten account</p>
        </div>
        <span className="rounded-full bg-[#BF0000] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
          Japan only
        </span>
      </div>
      <RakutenPayMark className="mt-4 h-6 w-36" />
      <p className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-100">
        You have to have Rakuten domestic setup requirements to pay from here.
      </p>
      {countryEntered && !japanOrder && (
        <p className="mt-3 text-sm text-muted-foreground">This option is only for orders shipped to Japan.</p>
      )}
    </div>
  );
}

function DisabledMethod({
  title,
  detail,
  children,
}: {
  title: string;
  detail: string;
  children: ReactNode;
}) {
  return (
    <div className="pointer-events-none select-none rounded-3xl border border-border bg-muted/50 p-4 opacity-60" aria-disabled="true">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-medium">{title}</p>
          <p className="text-sm text-muted-foreground">{detail}</p>
        </div>
        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-900">
          Coming Soon
        </span>
      </div>
      {children}
    </div>
  );
}

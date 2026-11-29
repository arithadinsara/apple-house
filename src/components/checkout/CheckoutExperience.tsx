"use client";

import { Container } from "@/components/layout/Container";
import { PaymentSection } from "@/components/checkout/PaymentSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/config/currency";
import { useCartHydrated } from "@/hooks/useCartHydrated";
import { useResolvedCart } from "@/hooks/useResolvedCart";
import { makeOrderId, rememberOrder } from "@/lib/order";
import { shippingSchema, type ShippingFormValues } from "@/lib/shipping";
import { useCart } from "@/store/cart";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const fields: { name: keyof ShippingFormValues; label: string; type?: string; autoComplete: string }[] = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "address", label: "Street address", autoComplete: "street-address" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "country", label: "Country", autoComplete: "country-name" },
  { name: "postalCode", label: "Postal code", autoComplete: "postal-code" },
];

export function CheckoutExperience() {
  const hydrated = useCartHydrated();
  const { lines, subtotal, shipping, total } = useResolvedCart();
  const clear = useCart((state) => state.clear);
  const router = useRouter();
  const form = useForm<ShippingFormValues>({
    resolver: zodResolver(shippingSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      country: "",
      postalCode: "",
    },
  });

  async function ensureShipping() {
    const valid = await form.trigger();
    if (!valid) return null;
    return form.getValues();
  }

  function finish(paypalOrderId: string) {
    const customer = form.getValues();
    const order = {
      id: makeOrderId(),
      paypalOrderId,
      method: "paypal" as const,
      createdAt: new Date().toISOString(),
      items: lines,
      subtotal,
      shipping,
      total,
      customer,
    };
    rememberOrder(order);
    clear();
    toast.success("Payment captured. Thank you.");
    router.push(`/order-success?order=${order.id}`);
  }

  if (!hydrated) {
    return (
      <Container className="pt-24">
        <div className="h-64 animate-pulse rounded-3xl bg-muted" />
      </Container>
    );
  }

  if (lines.length === 0) {
    return (
      <Container className="pt-24 pb-20">
        <h1 className="text-4xl font-semibold tracking-tight">Checkout</h1>
        <p className="mt-3 text-muted-foreground">Your cart is empty.</p>
        <Button asChild className="mt-6">
          <Link href="/shop">Return to shop</Link>
        </Button>
      </Container>
    );
  }

  return (
    <Container className="grid gap-10 pb-12 pt-24 lg:grid-cols-[minmax(0,1fr)_340px]">
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
        }}
        noValidate
      >
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Checkout</h1>
          <p className="mt-2 text-sm text-muted-foreground">Shipping details are saved with your order once payment is available.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.name} className={field.name === "address" ? "sm:col-span-2" : undefined}>
              <Label htmlFor={field.name}>{field.label}</Label>
              <Input
                id={field.name}
                type={field.type ?? "text"}
                autoComplete={field.autoComplete}
                className="mt-2"
                aria-invalid={Boolean(form.formState.errors[field.name])}
                aria-describedby={form.formState.errors[field.name] ? `${field.name}-error` : undefined}
                {...form.register(field.name)}
              />
              {form.formState.errors[field.name] && (
                <p id={`${field.name}-error`} className="mt-1 text-sm text-red-600">
                  {form.formState.errors[field.name]?.message}
                </p>
              )}
            </div>
          ))}
        </div>

        <PaymentSection
          amount={total}
          lines={lines}
          totals={{ subtotal, shipping, total }}
          customer={form.watch()}
          ensureShipping={ensureShipping}
          onPayPalSuccess={finish}
        />
      </form>

      <aside className="h-fit rounded-3xl bg-card p-5 shadow-card lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold">Order summary</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {lines.map((line) => (
            <li key={line.productId} className="flex justify-between gap-3">
              <span>
                {line.model} {line.storage}
                <span className="block text-muted-foreground">
                  {line.color} · {line.condition === "new" ? "New" : "Used"} · ×{line.quantity}
                </span>
              </span>
              <span className="font-medium">{formatPrice(line.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <dt>Total</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>
      </aside>
    </Container>
  );
}

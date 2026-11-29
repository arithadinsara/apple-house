"use client";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/config/currency";
import { readLastOrder } from "@/lib/order";
import type { StoredOrder } from "@/types";
import Link from "next/link";
import { useEffect, useState } from "react";

export function OrderSuccessView() {
  const [order, setOrder] = useState<StoredOrder | null | undefined>(undefined);

  useEffect(() => {
    setOrder(readLastOrder());
  }, []);

  if (order === undefined) {
    return (
      <Container className="pb-20 pt-28">
        <div className="h-48 animate-pulse rounded-3xl bg-muted" />
      </Container>
    );
  }

  if (!order) {
    return (
      <Container className="pb-20 pt-28">
        <h1 className="text-4xl font-semibold tracking-tight">No order on this device</h1>
        <p className="mt-3 max-w-lg text-muted-foreground">
          Completed orders are stored in this browser after a successful PayPal payment. If you just paid and landed here by accident, go back and try again.
        </p>
        <Button asChild className="mt-6">
          <Link href="/shop">Back to shop</Link>
        </Button>
      </Container>
    );
  }

  return (
    <Container className="max-w-3xl pb-16 pt-28">
      <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Order confirmed</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Thank you{order.customer?.name ? `, ${order.customer.name.split(" ")[0]}` : ""}.</h1>
      <p className="mt-3 text-muted-foreground">
        Order <span className="font-medium text-foreground">{order.id}</span>
        {order.paypalOrderId ? ` · PayPal ${order.paypalOrderId}` : ""}. A receipt is ready below.
      </p>
      <ul className="mt-8 divide-y divide-border rounded-3xl bg-card px-5 shadow-card">
        {order.items.map((item) => (
          <li key={item.productId} className="flex items-center justify-between gap-4 py-4 text-sm">
            <span>
              {item.model} {item.storage}
              <span className="block text-muted-foreground">
                {item.color} · {item.condition === "new" ? "New" : "Used"} · ×{item.quantity}
              </span>
            </span>
            <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>{formatPrice(order.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Shipping</dt>
          <dd>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</dd>
        </div>
        <div className="flex justify-between text-base font-semibold">
          <dt>Total</dt>
          <dd>{formatPrice(order.total)}</dd>
        </div>
      </dl>
      {order.customer && (
        <p className="mt-6 text-sm text-muted-foreground">
          Shipping to {order.customer.name}, {order.customer.address}, {order.customer.city}, {order.customer.country}{" "}
          {order.customer.postalCode}.
        </p>
      )}
      <Button asChild className="mt-8">
        <Link href="/shop">Continue shopping</Link>
      </Button>
    </Container>
  );
}

import { CartContents } from "@/components/cart/CartContents";
import { Container } from "@/components/layout/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review the iPhones in your Apple House cart before checkout.",
};

export default function CartPage() {
  return (
    <Container className="max-w-3xl pb-16 pt-28">
      <h1 className="text-4xl font-semibold tracking-tight">Cart</h1>
      <div className="mt-8">
        <CartContents />
      </div>
    </Container>
  );
}

import { CheckoutExperience } from "@/components/checkout/CheckoutExperience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Shipping details and payment for your Apple House order.",
};

export default function CheckoutPage() {
  return <CheckoutExperience />;
}

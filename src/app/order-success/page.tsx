import { OrderSuccessView } from "@/components/order/OrderSuccessView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order confirmed",
  description: "Your Apple House order summary.",
  robots: { index: false, follow: false },
};

export default function OrderSuccessPage() {
  return <OrderSuccessView />;
}

import Oders from "@/components/Account/Oders";
import { getOrdersByUserId } from "@/lib/api/order";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Orders | Pakku Account",
  description:
    "View and manage your recent orders, track shipments, and review your purchase history in your Pakku account.",
  robots: { index: false, follow: false },
};

export default async function OrdersPage() {
  const orders = await getOrdersByUserId(1);
  return (
    <main>
      <Oders data={orders} />
    </main>
  );
}

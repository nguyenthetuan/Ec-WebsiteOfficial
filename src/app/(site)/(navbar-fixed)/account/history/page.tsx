import HistoryPage from "@/components/Account/History";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Orders | Pakku Account",
  description:
    "View and manage your recent orders, track shipments, and review your purchase history in your Pakku account.",
  robots: { index: false, follow: false },
};

export default async function OrdersPage() {
  return (
    <main>
      <HistoryPage />
    </main>
  );
}

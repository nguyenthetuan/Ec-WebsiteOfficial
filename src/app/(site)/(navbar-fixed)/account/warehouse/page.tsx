import WarehouseInventory from "@/components/Account/Warehouse";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Warehouse Inventory | Pakku Account",
  description:
    "View and manage your warehouse inventory in your Pakku account.",
  robots: { index: false, follow: false },
};

export default function WarehousePage() {
  return (
    <main>
      <WarehouseInventory />
    </main>
  );
}

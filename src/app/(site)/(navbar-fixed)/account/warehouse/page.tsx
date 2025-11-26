import WarehouseInventory from "@/components/Account/Warehouse";
import { Metadata } from "next";
import { Suspense } from "react";
import Loading from "@/components/UI/Loading";

export const metadata: Metadata = {
  title: "Your Warehouse Inventory | Pakku Account",
  description:
    "View and manage your warehouse inventory in your Pakku account.",
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default function WarehousePage() {
  return (
    <main>
      <Suspense fallback={
        <div className="flex items-center justify-center w-full h-[40vh]">
          <Loading />
        </div>
      }>
        <WarehouseInventory />
      </Suspense>
    </main>
  );
}

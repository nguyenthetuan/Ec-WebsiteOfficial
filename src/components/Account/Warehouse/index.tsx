"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import useSWR from "swr";
import Loading from "@/components/UI/Loading";
import WarehouseTable from "./WarehouseTable";
import ConsolidationShipment from "./ConsolidationShipment";
import { WarehouseItem } from "@/types/warehouse";

const fetcher = (url) => axios.get(url).then((res) => res.data);

export default function WarehouseInventory() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchText, setSearchText] = useState("");
  const [debouncedText, setDebouncedText] = useState("");
  const [isProcessingPayPal, setIsProcessingPayPal] = useState(false);
  const [showConsolidation, setShowConsolidation] = useState(false);
  const [selectedItems, setSelectedItems] = useState<WarehouseItem[]>([]);

  const tabs = [
    "All",
    "Awaiting Arrival",
    "In Warehouse",
    "Packing",
    "Shipped",
  ];

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedText(searchText.trim());
    }, 500);
    return () => clearTimeout(handler);
  }, [searchText]);

  // Handle PayPal success redirect
  useEffect(() => {
    const handlePayPalSuccess = async () => {
      const paypalSuccess = searchParams.get("paypalSuccess");
      const token = searchParams.get("token");
      const referenceId = searchParams.get("referenceId");
      const trackingNumber = searchParams.get("trackingNumber");

      if (paypalSuccess === "true" && token && referenceId && trackingNumber) {
        setIsProcessingPayPal(true);

        try {
          // Get consolidation data from sessionStorage
          const pendingDataStr = sessionStorage.getItem("pendingConsolidation");
          if (!pendingDataStr) {
            alert("Consolidation data not found. Please try again.");
            router.push("/account/warehouse");
            return;
          }

          const pendingData = JSON.parse(pendingDataStr);

          // Lấy tracking number từ sessionStorage (đã được lưu khi tạo DHL shipment)
          const finalTrackingNumber = pendingData.trackingNumber;

          if (!finalTrackingNumber) {
            alert("Tracking number not found. Please try again.");
            router.push("/account/warehouse");
            return;
          }

          // Combine orders with PayPal payment
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/combine-orders`,
            {
              UserId: 7,
              WarehouseItemIds: pendingData.warehouseItemIds,
              TotalCombineShippingCost: pendingData.totalCombineShippingCost,
              TrackingNumber: finalTrackingNumber,
              ShippingAddressId: pendingData.shippingAddressId,
              PaymentMethod: "Paypal",
              PayPalOrderId: token, // PayPal order ID
            },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          if (response.data?.Success) {
            // Clear sessionStorage
            sessionStorage.removeItem("pendingConsolidation");

            // Redirect to thank you page
            const orderCode = response.data.Data?.OrderCode || referenceId;
            router.push(`/thanks?orderCode=${orderCode}&paypal=true`);
          } else {
            alert(
              response.data?.Message ||
                "Failed to combine orders after PayPal payment"
            );
            router.push("/account/warehouse");
          }
        } catch (err: any) {
          console.error("PayPal consolidation error:", err);
          alert(
            err.response?.data?.Message ||
              "An error occurred while processing your order"
          );
          router.push("/account/warehouse");
        } finally {
          setIsProcessingPayPal(false);
        }
      }
    };

    handlePayPalSuccess();
  }, [searchParams, router]);

  const query = useMemo(() => {
    const q = new URLSearchParams({
      nameSearch: debouncedText,
      status: activeTab,
      pageIndex: pageIndex.toString(),
      pageSize: pageSize.toString(),
    }).toString();
    return `/api/account/warehouse?${q}`;
  }, [debouncedText, activeTab, pageIndex, pageSize]);

  const { data, error, isLoading, mutate } = useSWR<any>(
    query, // ✅ Your own API route
    fetcher,
    {
      revalidateOnFocus: true,
    }
  );

  if (error)
    return (
      <div className="text-center py-16 bg-black/30 border border-white/10 rounded-2xl">
        <p className="text-red-400 font-semibold">⚠️ Failed to load data.</p>
        <button
          onClick={() => mutate()}
          className="mt-4 px-4 py-2 bg-cyan-500 text-black rounded-lg"
        >
          Retry
        </button>
      </div>
    );

  const items = Array.isArray(data) ? data : data?.data || [];
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.ProductName.toLowerCase().includes(search.toLowerCase()) ||
      item.SKU.toLowerCase().includes(search.toLowerCase()) ||
      item.OrderCode.toLowerCase().includes(search.toLowerCase());

    const matchesTab =
      activeTab === "All" ||
      (activeTab === "Awaiting Arrival" &&
        item.Status === "awaiting_arrival") ||
      (activeTab === "In Warehouse" && item.Status === "in_warehouse") ||
      (activeTab === "Packing" && item.Status === "packing") ||
      (activeTab === "Shipped" && item.Status === "shipped");

    return matchesSearch && matchesTab;
  });

  // Show loading screen while processing PayPal success
  if (isProcessingPayPal) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="flex flex-col items-center justify-center py-20">
          <Loading />
          <p className="mt-4 text-white text-lg">
            Processing your PayPal payment...
          </p>
          <p className="mt-2 text-white/60 text-sm">
            Please wait while we combine your orders.
          </p>
        </div>
      </div>
    );
  }

  const handleShowConsolidation = (selectedItemsData: WarehouseItem[]) => {
    setShowConsolidation(true);
    setSelectedItems(selectedItemsData);
  };

  const { totalWeight, totalChargeableWeight, totalVolumetricWeight } =
    useMemo(() => {
      const weight = selectedItems.reduce(
        (sum, item) => sum + (item?.Weight || 0),
        0
      );
      const chargeable = selectedItems.reduce(
        (sum, item) => sum + (item?.ChargeableWeight || 0),
        0
      );
      const volumetric = Math.max(weight, chargeable);

      return {
        totalWeight: weight,
        totalChargeableWeight: chargeable,
        totalVolumetricWeight: volumetric,
      };
    }, [selectedItems]);

  const hasSelected = selectedItems && selectedItems.length > 0;

  if (!selectedItems || selectedItems.length === 0) {
    return null; // early return AFTER hooks
  }

  return (
    <>
      {hasSelected && (
        <ConsolidationShipment
          isOpen={showConsolidation}
          onClose={() => setShowConsolidation(false)}
          selectedItems={selectedItems}
          totalWeight={totalWeight}
          totalChargeableWeight={totalChargeableWeight}
          totalVolumetricWeight={totalVolumetricWeight}
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 pixel-font flex items-center gap-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-package w-10 h-10 text-cyan-400"
            >
              <path d="m7.5 4.27 9 5.15" />
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m3.3 7 8.7 5 8.7-5" />
              <path d="M12 22V12" />
            </svg>
            Warehouse Inventory
          </h1>
          <p className="text-white/70">
            Manage your items stored in our Japan warehouse. Select items to
            consolidate and ship internationally.
          </p>
          {/* <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-sm text-blue-300">
          <strong>Debug Info:</strong>
          <div className="mt-2 space-y-1 font-mono text-xs">
            <div>User ID: tung.iurka88@gmail.com</div>
            <div>Logged in: Yes</div>
            <div>Email: tung.iurka88@gmail.com</div>
            <div>Total items: 0</div>
            <div>Loading: No</div>
          </div>
        </div> */}
        </div>

        <div className="mb-6 flex flex-col lg:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by product name, order ID, or SKU..."
            className="flex-1 px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-white/50 focus:border-cyan-400 focus:outline-none"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors 
            ${
              activeTab === tab
                ? "bg-cyan-500 text-black"
                : "bg-white/10 text-white/80 hover:bg-white/20"
            }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* {filteredItems.length === 0 &&
        (activeTab === "All" ? <EmptyWarehouse /> : <NotFoundWarehouse />)} */}

        {isLoading ? (
          <div className="flex items-center justify-center py-10">
            <Loading />
          </div>
        ) : (
          <WarehouseTable
            items={filteredItems}
            onShowConsolidation={handleShowConsolidation}
          />
        )}
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import useSWR, { SWRConfig } from "swr";
import axios from "axios";
import NoOrders from "./EmptyOrder";
import Loading from "@/components/UI/Loading";
import OrderCard from "./OrderCard";
import OrderDetailModal from "./Components/OrderDetailModal";

const filters = ["All", "Processing", "Paid", "Shipped", "Completed"];

const fetcher = async (url: string) => {
  const res = await axios.get(url);
  console.log("fetched data:", res.data.data.Data);
  return res.data.data.Data;
};

export default function PurchaseHistory() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [orderId, setOrderId] = useState<number | null>(null);
  const [openDetail, setOpenDetail] = useState<boolean>(false);

  // Map status text to API param
  const getStatusParam = (filter: string) => {
    if (filter === "All") return "";
    return (filters.indexOf(filter) - 1).toString();
  };

  const { data, isLoading } = useSWR(
    `/api/account/orders?status=${getStatusParam(activeFilter)}`,
    fetcher,
    {
      revalidateOnFocus: false, // Don't refetch when window regains focus
      revalidateOnReconnect: false, // Don't refetch on reconnect
      dedupingInterval: 60000, // Dedupe requests within 60 seconds
    }
  );

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
  };

  const handleOpenDetail = (id: number) => {
    setOrderId(id);
    setOpenDetail(true);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <h1 className="text-4xl font-bold text-white mb-8 pixel-font">
          Purchase History
        </h1>

        <div className="mb-6 flex flex-wrap gap-2">
          {filters?.map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterChange(filter)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeFilter === filter
                  ? "bg-cyan-500 text-black"
                  : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-10">
              <Loading />
            </div>
          ) : !data || data.length === 0 ? (
            <NoOrders status={activeFilter} />
          ) : (
            data.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onOpenDetail={handleOpenDetail}
              />
            ))
          )}
        </div>
      </div>

      <OrderDetailModal
        isOpen={openDetail}
        onClose={() => setOpenDetail(false)}
        orderId={orderId!!}
      />
    </>
  );
}

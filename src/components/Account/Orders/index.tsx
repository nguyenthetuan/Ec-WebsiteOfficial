"use client";

import { useState } from "react";
import useSWR from "swr";
import axios from "axios";
import NoOrders from "./EmptyOrder";
import Loading from "@/components/UI/Loading";
import OrderCard from "./OrderCard";
import OrderDetailModal from "./Components/OrderDetailModal";

const filters = ["All", "Processing", "Paid", "Shipped", "Completed"];
const fetcher = (url: string) => axios.get(url).then((res) => res.data.data);

export default function PurchaseHistory() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [orderId, setOrderId] = useState<number | null>(null);
  const [openDetail, setOpenDetail] = useState<boolean>(false);

  // Map status text to API param
  const getStatusParam = (filter: string) => {
    if (filter === "All") return "";
    return (filters.indexOf(filter) - 1).toString(); // 0–3
  };

  const { data, isLoading, mutate } = useSWR(
    `/api/account/orders?status=${getStatusParam(activeFilter)}`,
    fetcher
  );

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    mutate(); // optional; SWR will refetch automatically anyway
  };

  const handleOpenDetail = (id: number) => {
    setOrderId(id);
    setOpenDetail(true);
  };

  const orders = data || [];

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
          ) : orders?.length === 0 ? (
            <NoOrders status={activeFilter} />
          ) : (
            orders?.map((order) => (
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

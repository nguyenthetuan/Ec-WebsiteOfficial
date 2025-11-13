"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import axios from "axios";
import NoOrders from "./EmptyOrder";
import Loading from "@/components/UI/Loading";
import OrderCard from "./OrderCard";
import OrderDetailModal from "./OrderDetailModal";
import UIPagination from "@/components/UI/UIPagination";

const filters = [
  "All",
  "Awaiting Arrival",
  "In Warehouse",
  "Awaiting Payment",
  "Packing",
  "Shipped",
  "Cancelled",
];

const fetcher = async (url: string) => {
  const res = await axios.get(url);
  return res.data.data;
};

export default function PurchaseHistory() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [orderId, setOrderId] = useState<number | null>(null);
  const [openDetail, setOpenDetail] = useState<boolean>(false);
  const [pageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);

  const getStatusParam = (filter: string) => {
    if (filter === "All") return "";
    return (filters.indexOf(filter) - 1).toString();
  };

  const { data, isLoading } = useSWR(
    `/api/account/orders?status=${getStatusParam(
      activeFilter
    )}&pageSize=${pageSize}&pageIndex=${pageIndex}`,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      dedupingInterval: 60000,
    }
  );

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setPageIndex(1);
  };

  const handleOpenDetail = (id: number) => {
    setOrderId(id);
    setOpenDetail(true);
  };

  const orders = data?.Data || [];
  const totalRows = data?.totalRow;

  useEffect(() => {
    console.log(pageIndex);
  }, [pageIndex]);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <h1 className="text-4xl font-bold text-white mb-8 pixel-font">
          Purchase History
        </h1>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map((filter) => (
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

        {/* Orders */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-10">
              <Loading />
            </div>
          ) : orders.length === 0 ? (
            <NoOrders status={activeFilter} />
          ) : (
            orders.map((order: any) => (
              <OrderCard
                key={order.ID}
                order={order}
                onOpenDetail={handleOpenDetail}
              />
            ))
          )}
        </div>

        {/* Pagination */}
        {!isLoading && totalRows > pageSize && (
          <UIPagination
            total={totalRows}
            currentPage={pageIndex}
            pageSize={pageSize}
            onPageChange={setPageIndex}
          />
        )}
      </div>

      {/* Order Detail */}
      <OrderDetailModal
        isOpen={openDetail}
        onClose={() => setOpenDetail(false)}
        orderId={orderId ?? 0}
      />
    </>
  );
}

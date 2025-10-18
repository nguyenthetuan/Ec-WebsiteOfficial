"use client";

import React, { useState } from "react";
import TabAll from "./Tab/All";
import TabPaid from "./Tab/Paid";
import TabProcessing from "./Tab/Processing";
import TabShipped from "./Tab/Shipped";
import TabCompleted from "./Tab/Completed";
import useSWR from "swr";
import Loading from "@/components/UI/Loading";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  const text = await res.text();

  if (!res.ok) {
    let message = "Request failed";
    try {
      if (text) {
        const json = JSON.parse(text);
        message = json.message || json.error || message;
      }
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }

  if (!text) {
    // Handle empty success response
    return { data: [] };
  }

  try {
    return JSON.parse(text);
  } catch {
    console.warn("⚠️ Invalid JSON response:", text);
    return { data: [] };
  }
};

const Orders = () => {
  const tabs = ["All", "Paid", "Processing", "Shipped", "Completed"];
  const [activeTab, setActiveTab] = useState("All");

  const { data, isLoading, error } = useSWR("/api/account/orders", fetcher);

  if (isLoading)
    return (
      <div className="flex justify-center items-center mt-20">
        <Loading />
      </div>
    );

  if (error) throw new Error();

  const orders = data?.data || []; // ✅ Safe extraction

  const RenderEmpty = () => (
    <div className="bg-[#0a1448]/60 rounded-xl w-[80%] py-20 px-8 flex flex-col items-center gap-3">
      <div className="text-6xl mb-3">📦</div>
      <h3 className="text-lg font-semibold">No orders found</h3>
      <p className="text-gray-400 text-sm">
        No orders with status "{activeTab}".
      </p>
    </div>
  );

  const renderTab = (type: string) => {
    if (!orders.length) return <RenderEmpty />;

    switch (type) {
      case "All":
        return <TabAll data={orders} />;
      case "Processing":
        return (
          <TabProcessing data={orders.filter((elm) => elm.Status === 0)} />
        );
      case "Shipped":
        return <TabShipped data={orders.filter((elm) => elm.Status === 1)} />;
      case "Completed":
        return <TabCompleted data={orders.filter((elm) => elm.Status === 2)} />;
      case "Paid":
        return <TabPaid data={orders.filter((elm) => elm.Status === 3)} />;
      default:
        return <RenderEmpty />;
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      <h1 className="text-4xl font-bold text-white mb-8 pixel-font">
        Purchase History
      </h1>
      <div className="flex  gap-3 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-colors duration-200 
              ${
                activeTab === tab
                  ? "bg-cyan-500 text-white"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="flex justify-center">{renderTab(activeTab)}</div>
    </main>
  );
};

export default Orders;

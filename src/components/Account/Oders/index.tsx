"use client";
import React, { useState } from "react";
import TabAll from "./Tab/All";

const Orders = () => {
  const tabs = ["All", "Paid", "Processing", "Shipped", "Completed"];
  const [activeTab, setActiveTab] = useState("All");

  return (
    <main className="p-8 text-white text-center">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-8">Purchase History</h1>

      {/* Tabs */}
      <div className="flex justify-center gap-3 mb-12">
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

      <div className="flex justify-center">
        {activeTab === "All" ? (
          <TabAll />
        ) : (
          <div className="bg-[#0a1448]/60 rounded-xl w-[80%] py-20 px-8 flex flex-col items-center gap-3">
            <div className="text-6xl mb-3">📦</div>
            <h3 className="text-lg font-semibold">No orders found</h3>
            <p className="text-gray-400 text-sm">
              No orders with status "{activeTab}".
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Orders;

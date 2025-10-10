"use client";
import React from "react";
import { Calendar, MapPin, FileText, Copy } from "lucide-react";

const TabAll = () => {
  const orders = [
    {
      id: "ORD-971899",
      date: "10/9/2025",
      tracking: "JP70971899",
      shipping: "EMS",
      total: "$305.33",
      items: 1,
      status: "Processing",
    },
    {
      id: "ORD-584945",
      date: "10/8/2025",
      tracking: "JP91584945",
      shipping: "EMS",
      total: "$305.33",
      items: 1,
      status: "Processing",
    },
  ];

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex flex-col items-center gap-8 w-[80%] mx-auto">
      {orders.map((order) => (
        <div
          key={order.id}
          className="w-full bg-[#0a1448]/80 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-lg border border-white/10"
        >
          {/* Left side */}
          <div className="flex flex-col gap-3">
            {/* Order ID + Copy */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-lg">{order.id}</span>
              <button
                onClick={() => handleCopy(order.id)}
                className="text-gray-400 hover:text-white transition"
                title="Copy order ID"
              >
                <Copy size={16} />
              </button>
            </div>

            {/* Date */}
            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <Calendar size={14} />
              <span>{order.date}</span>
            </div>

            {/* Tracking info */}
            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <MapPin size={14} />
              <span>
                Tracking: {order.tracking} • {order.shipping}
              </span>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 mt-2">
              <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-1.5 rounded-md text-sm font-medium transition">
                Order again
              </button>
              <button className="bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-md text-sm font-medium transition">
                View details
              </button>
            </div>
          </div>

          {/* Right side */}
          <div className="flex flex-col items-end text-right">
            <div className="text-cyan-400 text-lg font-semibold">
              {order.total}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300 mt-1">
              <FileText size={14} />
              <span>{order.items} items</span>
            </div>
            <div className="mt-3 bg-cyan-700/40 text-cyan-300 text-xs font-semibold px-3 py-1 rounded-full">
              {order.status}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TabAll;

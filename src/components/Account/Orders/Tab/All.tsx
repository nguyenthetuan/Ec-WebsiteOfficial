"use client";
import React, { useRef } from "react";
import { Calendar, MapPin, FileText, Copy } from "lucide-react";
import ModalDetailOrder from "../Components/ModalDetail";
import moment from "moment";
import { formatMoney } from "@/utils/fomat/formatMoney";
import { RenderEmpty } from "../Components/RenderEmpty";
const TabAll = (props) => {
  const refModalDetail = useRef<any>(null);
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };
  const showModal = (id) => {
    refModalDetail.current.open(id);
  };

  const getStatusText = (status: number) => {
    switch (status) {
      case 0:
        return "Process";
      case 1:
        return "Shipped";
      case 2:
        return "Complete";
      case 3:
        return "Paid";
      default:
        return "Không xác định";
    }
  };

  console.log("props", props);

  return (
    <div className="flex flex-col items-center gap-8 w-full mx-auto">
      {props?.data?.length
        ? props?.data?.map((order) => (
            <div
              key={order.id}
              className="w-full bg-[#0a1448]/80 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-lg border border-white/10"
            >
              {/* Left side */}
              <div className="flex flex-col gap-3">
                {/* Order ID + Copy */}
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-lg text-white">
                    {order.OrderCode}
                  </span>
                  <button
                    onClick={() => handleCopy(order.OrderCode)}
                    className="text-gray-400 hover:text-white transition"
                    title="Copy order ID"
                  >
                    <Copy size={16} />
                  </button>
                </div>

                {/* Date */}
                <div className="flex items-center gap-2 text-gray-300 text-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-calendar w-5 h-5 text-cyan-400"
                  >
                    <path d="M8 2v4"></path>
                    <path d="M16 2v4"></path>
                    <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                    <path d="M3 10h18"></path>
                  </svg>
                  <span>{moment(order.CreatedDate).format("DD/MM/YYYY")}</span>
                </div>

                {/* Tracking info */}
                <div className="flex items-center gap-2 text-gray-300 text-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-map-pin w-4 h-4 text-cyan-300"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>
                    Tracking: {order.tracking} • {order.shipping}
                  </span>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 mt-2">
                  <button className="rounded-lg border border-cyan-400/40 px-3 py-2 font-semibold text-cyan-200 hover:bg-cyan-500/10">
                    Order again
                  </button>
                  <button
                    onClick={() => showModal(order?.ID)}
                    className="rounded-lg border border-white/20 px-3 py-2 font-semibold text-white/70 hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    View details
                  </button>
                </div>
              </div>

              {/* Right side */}
              <div className="flex flex-col items-end text-right">
                <div className="text-cyan-400 text-lg font-semibold">
                  {formatMoney(order.TotalAmount)}$
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300 mt-1">
                  <FileText size={14} />
                  <span>{order.items} items</span>
                </div>
                <div className="mt-3 bg-cyan-700/40 text-cyan-300 text-xs font-semibold px-3 py-1 rounded-full">
                  {getStatusText(order.Status)}
                </div>
              </div>
            </div>
          ))
        : RenderEmpty("All")}
      <ModalDetailOrder ref={refModalDetail} />
    </div>
  );
};

export default TabAll;

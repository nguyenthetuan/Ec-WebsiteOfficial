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
    <div className="flex flex-col items-center gap-8 w-[80%] mx-auto">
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
                  <span className="font-semibold text-lg">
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
                  <Calendar size={14} />
                  <span>{moment(order.CreatedDate).format("DD/MM/YYYY")}</span>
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
                  <button
                    onClick={() => showModal(order?.ID)}
                    className="bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-md text-sm font-medium transition"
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

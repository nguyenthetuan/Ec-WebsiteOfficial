"use client";

import { OrderData } from "@/types/order";
import { formatDateTime } from "@/utils";
import { Calendar, DollarSign, MapPin, Copy } from "lucide-react";
import { useState } from "react";

interface Props {
  order: OrderData;
  onOpenDetail: (id: number) => void;
}

export default function OrderCard({ order, onOpenDetail }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(order.OrderCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  function getStatusStyle(status: string | number) {
    const name =
      typeof status === "number"
        ? ["Processing", "Paid", "Shipped", "Completed"][
            Math.max(0, Math.min(3, status))
          ]
        : status;
    switch (name) {
      case "Processing":
        return "bg-amber-500/20 text-amber-400";
      case "Paid":
        return "bg-teal-500/20 text-teal-400";
      case "Shipped":
        return "bg-blue-500/20 text-blue-400";
      case "Completed":
        return "bg-green-500/20 text-green-400";
      default:
        return "bg-white/10 text-white/60";
    }
  }

  return (
    <div className="bg-black/30 border border-white/10 rounded-2xl p-6 cursor-pointer hover:border-cyan-400/40 hover:shadow-lg transition-all">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-lg font-bold text-white pixel-font">
            {order.OrderCode}
          </span>
          <button
            onClick={handleCopy}
            className="text-white/60 hover:text-cyan-400 transition-colors"
            aria-label="Copy Order ID"
            title="Copy Order ID"
          >
            <Copy className={`w-4 h-4 ${copied ? "text-cyan-400" : ""}`} />
          </button>
          {copied && (
            <span className="text-xs text-cyan-400 animate-fade-in">
              Copied!
            </span>
          )}
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
            order.PaymentStatus
          )}`}
        >
          {typeof order.PaymentStatus === "number"
            ? ["Processing", "Paid", "Shipped", "Completed"][
                order.PaymentStatus
              ]
            : order.PaymentStatus}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white/80">
        <OrderInfo
          icon={<Calendar className="w-5 h-5 text-cyan-400" />}
          text={formatDateTime(order.CreatedDate)}
        />
        <OrderInfo
          icon={<DollarSign className="w-5 h-5 text-cyan-400" />}
          text={order.GrandTotal.toLocaleString()}
        />
      </div>

      <div className="mt-3 flex items-center space-x-2 text-xs text-white/60">
        <MapPin className="w-4 h-4 text-cyan-300" />
        <span>Tracking: {order.TrackingNumber}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <button className="rounded-lg border border-cyan-400/40 px-3 py-2 font-semibold text-cyan-200 hover:bg-cyan-500/10">
          Order again
        </button>
        <button
          onClick={() => onOpenDetail(order.ID)}
          className="rounded-lg border border-white/20 px-3 py-2 font-semibold text-white/70 hover:border-cyan-400/40 hover:text-cyan-200"
        >
          View details
        </button>
      </div>
    </div>
  );
}

function OrderInfo({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center space-x-2">
      {icon}
      <span>{text}</span>
    </div>
  );
}

import { WarehouseItem } from "@/types/warehouse";
import Image from "next/image";
import WarehouseItemDetail from "./WarehouseItemDetail";
import { useState } from "react";

interface WarehouseTableProps {
  items: WarehouseItem[];
}

export default function WarehouseTable({ items }: WarehouseTableProps) {
  const [showDetail, setShowDetail] = useState(false);
  const [wId, setWId] = useState<number | null>(null);

  const openDetail = (id: number) => {
    setWId(id);
    setShowDetail(true);
  };

  if (!items || items.length === 0) {
    return (
      <div className="text-center py-16 bg-black/30 border border-white/10 rounded-2xl">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-package w-24 h-24 text-white/40 mx-auto mb-6"
        >
          <path d="m7.5 4.27 9 5.15" />
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
        <h3 className="text-xl font-semibold text-white mb-2 pixel-font">
          No items found
        </h3>
        <p className="text-white/60 mb-4">
          Try adjusting your filters or search query
        </p>
      </div>
    );
  }

  return (
    <>
      <WarehouseItemDetail
        wId={wId}
        isOpen={showDetail}
        onClose={() => setShowDetail(false)}
      />
      <div className="bg-black/30 border border-white/10 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="px-4 py-3 text-left w-10"></th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-white/80">
                  Product
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-white/80">
                  Order ID
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-white/80">
                  Arrival Date
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-white/80">
                  Storage
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-white/80">
                  Weight
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-white/80">
                  Dimensions
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-white/80">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-white/80">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/10">
              {items.map((item) => (
                <tr
                  key={item.ID}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="px-4 py-4">
                    <button
                      className="w-5 h-5 border-2 rounded flex items-center justify-center hover:border-cyan-400 transition-colors"
                      style={{
                        borderColor: "rgba(255, 255, 255, 0.4)",
                        backgroundColor: "transparent",
                      }}
                    />
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={item.ProductImage}
                        alt={item.ProductName}
                        width={48}
                        height={48}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div>
                        <p className="font-medium text-white hover:text-cyan-400 transition-colors cursor-pointer">
                          {item.ProductName}
                        </p>
                        <p className="text-xs text-white/60">SKU: {item.SKU}</p>
                        <p className="text-xs text-white/60">Qty: 1</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span className="font-mono text-sm text-cyan-400">
                      {item.OrderCode}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-white">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-calendar w-4 h-4 text-white/60"
                      >
                        <path d="M8 2v4" />
                        <path d="M16 2v4" />
                        <rect
                          width="18"
                          height="18"
                          x="3"
                          y="4"
                          rx="2"
                          ry="2"
                        />
                        <path d="M3 10h18" />
                      </svg>
                      <span className="text-sm">
                        {new Date(item.ArrivalDate).toLocaleDateString()}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span className="text-sm text-green-400">
                      {item.StorageLocation || "0 days"}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="text-sm text-white">
                      <div className="flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-weight w-3 h-3"
                        >
                          <circle cx="12" cy="5" r="3" />
                          <path d="M6.5 8a2 2 0 0 0-1.9 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.9-2.54L19.4 9.5A2 2 0 0 0 17.5 8Z" />
                        </svg>
                        {item.Weight || 0} kg
                      </div>
                      <div className="text-xs text-cyan-400">
                        Chargeable: {item.ChargeableWeight || 0} kg
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span className="text-sm text-white">
                      {item.Dimensions || "N/A"}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.Status === "in_warehouse"
                          ? "bg-green-500/20 text-green-400"
                          : item.Status === "awaiting_arrival"
                          ? "bg-blue-500/20 text-blue-400"
                          : item.Status === "packing"
                          ? "bg-yellow-500/20 text-yellow-300"
                          : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {item.Status.replace("_", " ")}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openDetail(item.ID)}
                        className="px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 text-xs font-bold rounded transition-all flex items-center gap-1"
                        title="View details"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-eye w-3 h-3"
                        >
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                        Details
                      </button>

                      {item.Status === "awaiting_arrival" && (
                        <button className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black text-xs font-bold rounded transition-all">
                          Mark Arrived
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

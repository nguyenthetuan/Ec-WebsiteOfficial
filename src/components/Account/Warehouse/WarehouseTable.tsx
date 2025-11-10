import { WarehouseItem } from "@/types/warehouse";
import Image from "next/image";
import WarehouseItemDetail from "./WarehouseItemDetail";
import ConsolidationShipment from "./ConsolidationShipment";
import { useState } from "react";
import { Calendar, Eye, Package, Weight } from "lucide-react";

interface WarehouseTableProps {
  items: WarehouseItem[];
}

export default function WarehouseTable({ items }: WarehouseTableProps) {
  const [showDetail, setShowDetail] = useState(false);
  const [wId, setWId] = useState<number | null>(null);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [showConsolidation, setShowConsolidation] = useState(false);
  
  // Toggle select/deselect item
  const handleSelect = (id: number) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  // Deselect all items
  const handleDeselectAll = () => {
    setSelectedItems([]);
  };

  // Open consolidation shipment modal
  const handleShipSelected = () => {
    setShowConsolidation(true);
  };

  const openDetail = (id: number) => {
    setWId(id);
    setShowDetail(true);
  };

  // Calculate totals for selected items
  const selectedItemsData = items.filter((item) => selectedItems.includes(item.ID));
  const totalWeight = selectedItemsData.reduce((sum, item) => sum + (item.Weight || 0), 0);
  const totalChargeableWeight = selectedItemsData.reduce((sum, item) => sum + (item.ChargeableWeight || 0), 0);
  // Volumetric weight calculation: for now, using max of weight and chargeable weight
  const totalVolumetricWeight = Math.max(totalWeight, totalChargeableWeight);

  if (!items || items.length === 0) {
    return (
      <div className="text-center py-16 bg-black/30 border border-white/10 rounded-2xl">
        <Package className="w-24 h-24 text-white/40 mx-auto mb-6" />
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
    {selectedItems.length > 0 && (
<div className="mb-6 bg-black/30 border border-cyan-400/30 rounded-2xl p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Left Section */}
        <div className="flex items-center gap-6">
          {/* Deselect Button */}
          <button 
            onClick={handleDeselectAll}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <div className="w-5 h-5 border-2 rounded bg-cyan-500 border-cyan-500 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-check-circle2 w-4 h-4 text-black"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <span className="text-sm font-medium">Deselect All</span>
          </button>

          {/* Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-white/60">Selected Items</p>
              <p className="text-lg font-bold text-cyan-400">{selectedItems.length}</p>
            </div>
            <div>
              <p className="text-xs text-white/60">Actual Weight</p>
              <p className="text-lg font-bold text-white">{totalWeight.toFixed(2)} kg</p>
            </div>
            <div>
              <p className="text-xs text-white/60">Volumetric Weight</p>
              <p className="text-lg font-bold text-white">{totalVolumetricWeight.toFixed(2)} kg</p>
            </div>
            <div>
              <p className="text-xs text-white/60">Chargeable Weight</p>
              <p className="text-lg font-bold text-cyan-400">{totalChargeableWeight.toFixed(2)} kg</p>
            </div>
          </div>
        </div>

        {/* Ship Button */}
        <button
          onClick={handleShipSelected}
          disabled={selectedItems.length === 0}
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 justify-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-truck w-5 h-5"
          >
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
            <path d="M15 18H9" />
            <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
            <circle cx="17" cy="18" r="2" />
            <circle cx="7" cy="18" r="2" />
          </svg>
          <span>Ship Selected Items</span>
        </button>
        </div>
      </div>
    )}
      <WarehouseItemDetail
        wId={wId}
        isOpen={showDetail}
        onClose={() => setShowDetail(false)}
      />
      <ConsolidationShipment
        isOpen={showConsolidation}
        onClose={() => setShowConsolidation(false)}
        selectedItems={selectedItemsData}
        totalWeight={totalWeight}
        totalChargeableWeight={totalChargeableWeight}
        totalVolumetricWeight={totalVolumetricWeight}
      />
      {/* ✅ Added proper scroll container */}
      <div className="bg-black/30 border border-white/10 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto overflow-y-visible">
          <table
            className="w-full border-collapse"
            style={{ minWidth: "1600px" }}
          >
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th
                  className="px-4 py-3 text-left"
                  style={{ width: "50px", minWidth: "50px" }}
                >
                  {/* Checkbox column */}
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-semibold text-white/80"
                  style={{ width: "400px", minWidth: "400px" }}
                >
                  Product
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-semibold text-white/80"
                  style={{ width: "200px", minWidth: "200px" }}
                >
                  Order Code
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-semibold text-white/80"
                  style={{ width: "150px", minWidth: "150px" }}
                >
                  Arrival Date
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-semibold text-white/80"
                  style={{ width: "120px", minWidth: "120px" }}
                >
                  Storage
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-semibold text-white/80"
                  style={{ width: "150px", minWidth: "150px" }}
                >
                  Weight
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-semibold text-white/80"
                  style={{ width: "130px", minWidth: "130px" }}
                >
                  Dimensions
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-semibold text-white/80"
                  style={{ width: "180px", minWidth: "180px" }}
                >
                  Status
                </th>
                <th
                  className="px-4 py-3 text-left text-sm font-semibold text-white/80"
                  style={{ width: "220px", minWidth: "220px" }}
                >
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
                  {/* Checkbox */}
                  <td
                    className="px-4 py-4"
                    style={{ width: "50px", minWidth: "50px" }}
                  >
                    <button
                      className="w-5 h-5 border-2 rounded flex items-center justify-center hover:border-cyan-400 transition-colors"
                      style={{
                        borderColor: selectedItems.includes(item.ID) ? "#06b6d4" : "rgba(255, 255, 255, 0.4)",
                        backgroundColor: selectedItems.includes(item.ID) ? "#06b6d4" : "transparent",
                      }}
                      onClick={() => handleSelect(item.ID)}
                    >
                      {selectedItems.includes(item.ID) && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-3 h-3 text-black"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      )}
                    </button>
                  </td>

                  {/* Product */}
                  <td
                    className="px-4 py-4"
                    style={{ width: "400px", minWidth: "400px" }}
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={item.ProductImage}
                        alt={item.ProductName}
                        width={48}
                        height={48}
                        className="w-12 h-12 object-cover rounded flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-white hover:text-cyan-400 transition-colors cursor-pointer break-words line-clamp-2">
                          {item.ProductName}
                        </p>
                        <p className="text-xs text-white/60 break-all">
                          SKU: {item.SKU}
                        </p>
                        <p className="text-xs text-white/60">Qty: 1</p>
                      </div>
                    </div>
                  </td>

                  {/* Order Code */}
                  <td
                    className="px-4 py-4"
                    style={{ width: "200px", minWidth: "200px" }}
                  >
                    <span className="font-mono text-sm text-cyan-400 break-all">
                      {item.OrderCode}
                    </span>
                  </td>

                  {/* Arrival Date */}
                  <td
                    className="px-4 py-4 whitespace-nowrap"
                    style={{ width: "150px", minWidth: "150px" }}
                  >
                    <div className="flex items-center gap-2 text-white">
                      <Calendar className="w-4 h-4 text-white/60 flex-shrink-0" />
                      <span className="text-sm">
                        {new Date(item.ArrivalDate).toLocaleDateString()}
                      </span>
                    </div>
                  </td>

                  {/* Storage */}
                  <td
                    className="px-4 py-4 text-sm text-green-400"
                    style={{ width: "120px", minWidth: "120px" }}
                  >
                    {item.StorageLocation || "0 days"}
                  </td>

                  {/* Weight */}
                  <td
                    className="px-4 py-4 text-sm text-white"
                    style={{ width: "150px", minWidth: "150px" }}
                  >
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        <Weight className="w-3 h-3 flex-shrink-0" />
                        {item.Weight || 0} kg
                      </div>
                      <div className="text-xs text-cyan-400 whitespace-nowrap">
                        Chargeable: {item.ChargeableWeight || 0} kg
                      </div>
                    </div>
                  </td>

                  {/* Dimensions */}
                  <td
                    className="px-4 py-4 text-sm text-white whitespace-nowrap"
                    style={{ width: "130px", minWidth: "130px" }}
                  >
                    {item.Dimensions || "N/A"}
                  </td>

                  {/* Status */}
                  <td
                    className="px-4 py-4"
                    style={{ width: "180px", minWidth: "180px" }}
                  >
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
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

                  {/* Action */}
                  <td
                    className="px-4 py-4"
                    style={{ width: "220px", minWidth: "220px" }}
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        onClick={() => openDetail(item.ID)}
                        className="px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 text-xs font-bold rounded transition-all flex items-center gap-1 whitespace-nowrap"
                      >
                        <Eye className="w-3 h-3" />
                        Details
                      </button>

                      {item.Status === "awaiting_arrival" && (
                        <button className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black text-xs font-bold rounded transition-all whitespace-nowrap">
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

import Image from "next/image";
import { WarehouseItem } from "@/types/warehouse";
import { WeightSummary } from "../utils";
import { BOX_WEIGHT } from "../constants";

type StepReviewProps = {
  selectedItems: WarehouseItem[];
  weightSummary: WeightSummary;
};

const StepReview = ({ selectedItems, weightSummary }: StepReviewProps) => {
  return (
    <div className="p-6 space-y-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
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
              className="lucide lucide-package w-6 h-6 text-cyan-400"
            >
              <path d="m7.5 4.27 9 5.15" />
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m3.3 7 8.7 5 8.7-5" />
              <path d="M12 22V12" />
            </svg>
            Selected Items ({selectedItems.length})
          </h3>

          <div className="space-y-3">
            {selectedItems.map((item) => (
              <div
                key={item.ID}
                className="bg-white/5 rounded-lg p-4 flex items-center gap-4"
              >
                <Image
                  src={item.ProductImage}
                  alt={item.ProductName_EN}
                  width={64}
                  height={64}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <p className="font-medium text-white line-clamp-2">
                    {item.ProductName_EN}
                  </p>
                  <p className="text-sm text-white/60">
                    Order: {item.OrderCode} • Qty: 1
                  </p>
                  <p className="text-sm text-white/60">
                    Weight: {item.Weight?.toFixed(2) || 0} kg
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
          <h4 className="font-semibold text-cyan-300 mb-3">Weight Summary</h4>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-white/60">Actual Weight</p>
              <p className="text-lg font-bold text-white">
                {weightSummary.totalWeightWithBox.toFixed(2)} kg
              </p>
              <p className="text-xs text-white/40">(+{BOX_WEIGHT}kg box)</p>
            </div>
            <div>
              <p className="text-xs text-white/60">Volumetric Weight</p>
              <p className="text-lg font-bold text-white">
                {weightSummary.totalVolumetricWeightWithBox.toFixed(2)} kg
              </p>
              <p className="text-xs text-white/40">(+{BOX_WEIGHT}kg box)</p>
            </div>
            <div>
              <p className="text-xs text-white/60">Chargeable Weight</p>
              <p className="text-lg font-bold text-cyan-400">
                {weightSummary.totalChargeableWeightWithBox.toFixed(2)} kg
              </p>
              <p className="text-xs text-white/40">(+{BOX_WEIGHT}kg box)</p>
            </div>
          </div>
          <p className="text-xs text-white/60 mt-3">
            * Chargeable weight is the greater of actual weight and volumetric weight
            (includes 0.2kg box weight)
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepReview;


"use client";

import { useState } from "react";
import OrderSummary from "./OrderSummary";
import ShippingEstimator from "./ShippingEstimator";
import CheckoutCard from "./CheckoutCard";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { ArrowLeft } from "lucide-react";

export default function Checkout() {
  const product = useSelector((state: RootState) => state.checkout.product);
  const [deliType, setDeliType] = useState<"direct" | "store">("direct");
  const [isEstimateOpen, setIsEstimateOpen] = useState(false);
  const [estimateParams, setEstimateParams] = useState<{
    initialCountry?: string;
    initialZip?: string;
    onApply?: (data: {
      country: string;
      city: string;
      zip: string;
      weight: number;
      length: number;
      width: number;
      height: number;
    }) => void;
  } | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10">
      {/* Back button */}
      <button
        type="button"
        className="mb-4 sm:mb-6 flex items-center gap-2 text-white/80 hover:text-cyan-400 transition-colors text-sm sm:text-base"
        onClick={() => history.back()}
      >
        <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        <span>Back</span>
      </button>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Left: Checkout & Delivery */}
        <div className="lg:col-span-2">
          <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-4 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2 pixel-font">
              Checkout
            </h1>
            <p className="text-white/80 mb-6 sm:mb-8 text-sm sm:text-base">
              Review your order details and complete your purchase securely.
            </p>

            <CheckoutCard item={product} />

            {/* Delivery Options */}
            <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-white/5 border border-white/10 rounded-lg">
              <h3 className="text-lg font-bold text-white mb-4 pixel-font">
                Choose Delivery Method
              </h3>

              {["direct", "store"].map((key) => {
                const option =
                  key === "direct"
                    ? {
                        title: "Direct International Shipping",
                        desc: "Ship directly from Japan to your destination.",
                        highlights: [],
                      }
                    : {
                        title: "Store at Warehouse",
                        desc: "Store items in our Japan warehouse.",
                        highlights: [
                          "✓ 30 days free storage",
                          "✓ Combine multiple orders",
                          "✓ Save on shipping costs",
                          "• $1/day after 30 days • Auto-disposal after 90 days",
                        ],
                      };

                const isActive = deliType === key;

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDeliType(key as "direct" | "store")}
                    className={`w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-all mb-3 text-sm sm:text-base ${
                      isActive
                        ? "border-cyan-400 bg-cyan-500/10"
                        : "border-white/20 bg-white/5 hover:border-cyan-400/50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-bold text-white">
                        {option.title}
                      </span>
                      {isActive && (
                        <span className="w-4 h-4 sm:w-5 sm:h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                          <span className="text-black text-xs">✓</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-white/70 mb-2">{option.desc}</p>

                    {option.highlights.length > 0 && (
                      <div className="text-xs sm:text-sm text-cyan-300 space-y-1">
                        {option.highlights.slice(0, -1).map((line, i) => (
                          <div key={i}>{line}</div>
                        ))}
                        <div className="text-yellow-300">
                          {option.highlights.at(-1)}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-4">
            <OrderSummary
              deliType={deliType}
              onOpenEstimateShipping={(params) => {
                setEstimateParams(params);
                setIsEstimateOpen(true);
              }}
            />
          </div>
        </div>
      </div>

      {/* Shipping Estimator Modal */}
      {isEstimateOpen && estimateParams && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-2 sm:px-0">
          <div className="w-full sm:w-auto">
            <ShippingEstimator
              onClose={() => setIsEstimateOpen(false)}
              productId={product.ID}
              initialCountry={estimateParams.initialCountry}
              initialZip={estimateParams.initialZip}
              onApply={(data) => {
                if (estimateParams.onApply) {
                  estimateParams.onApply(data);
                }
                setIsEstimateOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

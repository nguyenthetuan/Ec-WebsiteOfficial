"use client";

import { useEffect, useState } from "react";
import OrderSummary from "./OrderSummary";
import Loading from "../UI/Loading";
import ShippingEstimator from "./ShippingEstimator";
import useSWR from "swr";
import axios from "axios";
import CheckoutCard from "./CheckoutCard";

const fetcher = (url) => axios.get(url).then((res) => res.data.data);

export default function Checkout({ productId }: { productId: string }) {
  const { data, isLoading } = useSWR(`/api/product/${productId}`, fetcher);
  const [deliType, setDeliType] = useState<"direct" | "store">("direct");

  // 🔹 Modal + Delete state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );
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

  useEffect(() => {
    console.log("Data: ", data?.Data);
  }, [data]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      {/* 🔙 Back button */}
      <button
        type="button"
        className="hover-lift press focus-glow ring-0 mb-6 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors"
        onClick={() => history.back()}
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
          className="lucide lucide-arrow-left w-5 h-5"
        >
          <path d="M12 19l-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        <span>Back</span>
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-white mb-2 pixel-font">
              Checkout
            </h1>
            <p className="text-white/80 mb-8">
              Review your order details and complete your purchase securely.
            </p>

            {isLoading ? (
              <div className="flex items-center justify-center py-10">
                <Loading />
              </div>
            ) : (
              <CheckoutCard item={data?.Data} />
            )}

            {/* 🚚 Delivery options */}

            <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-lg">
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
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all mb-2 ${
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
                        <span className="w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                          <span className="text-black text-xs">✓</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-white/70 mb-2">{option.desc}</p>

                    {option.highlights.length > 0 && (
                      <div className="text-xs text-cyan-300 space-y-1">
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

        {/* 💰 Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary
            deliType={deliType}
            onOpenEstimateShipping={(params) => {
              setEstimateParams(params);
              setIsEstimateOpen(true);
            }}
          />
        </div>
      </div>

      {isEstimateOpen && estimateParams && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <ShippingEstimator
            onClose={() => setIsEstimateOpen(false)}
            productId={data?.Data.ID}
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
      )}
    </div>
  );
}

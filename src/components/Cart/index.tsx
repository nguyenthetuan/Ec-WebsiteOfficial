// src/app/cart/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart } from "@/lib/store/cartSlice";
import { RootState } from "@/lib/store";
import Image from "next/image";
import OrderSummary from "./OrderSummary";
import EmptyCart from "./EmptyCart";

const USER_ID = 1; // Replace with real auth context later

export default function Cart() {
  const dispatch = useDispatch<any>();
  const { Products, TotalAmount, TotalItems, status } = useSelector(
    (state: RootState) => state.cart
  );

  const [deliType, setDeliType] = useState<"direct" | "store">("direct");

  // Fetch cart from backend
  useEffect(() => {
    dispatch(fetchCart(USER_ID));
  }, [dispatch]);

  const deliveryOptions = [
    {
      key: "direct",
      title: "Direct International Shipping",
      desc: "Ship directly from Japan to your destination. Select shipping method and pay now.",
      highlights: [],
    },
    {
      key: "store",
      title: "Store at Warehouse",
      desc: "Store items in our Japan warehouse and consolidate multiple orders for international shipping later.",
      highlights: [
        "✓ 30 days free storage",
        "✓ Combine multiple orders",
        "✓ Save on shipping costs",
        "• $1/day after 30 days • Auto-disposal after 90 days",
      ],
    },
  ];

  // loading or empty states
  if (status === "loading")
    return (
      <p className="text-center py-20 text-white/70">Loading your cart...</p>
    );

  const cart = Products?.filter((item) => item.Product) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      {/* Back button */}
      <button className="hover-lift press focus-glow ring-0 mb-6 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors">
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
        Back
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* 🧾 Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-white mb-2 pixel-font">
              Your Bag
            </h1>
            <p className="text-white/80 mb-8">
              Items in your bag are not reserved — check out now to make them
              yours.
            </p>

            {/* Empty state */}
            {cart.length === 0 ? (
              <EmptyCart />
            ) : (
              <>
                {/* Product list */}
                <div className="space-y-6">
                  {cart.map((item) => (
                    <div
                      key={item.CartProductID}
                      className="flex items-center justify-between border-b border-white/10 pb-4"
                    >
                      <div className="flex items-center gap-4">
                        <Image
                          src={item.Product.ImageUrl}
                          alt={item.Product.Name}
                          width={100}
                          height={100}
                          className="rounded-lg object-cover"
                        />
                        <div>
                          <h2 className="font-semibold text-white">
                            {item.Product.Name}
                          </h2>
                          <p className="text-white/70 text-sm">
                            {item.Product.Market}
                          </p>
                          <p className="text-yellow-400 font-bold mt-1">
                            ¥{item.Product.Price.toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <button className="text-red-400 hover:underline text-sm">
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                {/* Delivery options */}
                <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-lg">
                  <h3 className="text-lg font-bold text-white mb-4 pixel-font">
                    Choose Delivery Method
                  </h3>

                  <div className="space-y-3">
                    {deliveryOptions.map(({ key, title, desc, highlights }) => {
                      const isActive = deliType === key;

                      return (
                        <button
                          key={key}
                          onClick={() => setDeliType(key)}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                            isActive
                              ? "border-cyan-400 bg-cyan-500/10"
                              : "border-white/20 bg-white/5 hover:border-cyan-400/50"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="font-bold text-white">{title}</div>
                            {isActive && (
                              <div className="w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                                <span className="text-black text-xs">✓</span>
                              </div>
                            )}
                          </div>

                          <p className="text-sm text-white/70 mb-2">{desc}</p>

                          {highlights.length > 0 && (
                            <div className="text-xs text-cyan-300 space-y-1">
                              {highlights.slice(0, -1).map((line, i) => (
                                <div key={i}>{line}</div>
                              ))}
                              <div className="text-yellow-300">
                                {highlights.at(-1)}
                              </div>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clear cart button */}
                <div className="mt-6 flex justify-end">
                  <button
                    // onClick={handleClearCart}
                    className="text-sm text-white/70 hover:text-red-400 transition"
                  >
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 🧾 Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary
            number={TotalItems || 0}
            deliType={deliType}
            // totalAmount={TotalAmount || 0}
          />
        </div>
      </div>
    </div>
  );
}

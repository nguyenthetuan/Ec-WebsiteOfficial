"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart, setCartFromCache } from "@/lib/store/cartSlice";
import { RootState } from "@/lib/store";
import OrderSummary from "./OrderSummary";
import EmptyCart from "./EmptyCart";
import CartItem from "./CartItem";
import Loading from "../UI/Loading";

const USER_ID = 1;

export default function Cart() {
  const dispatch = useDispatch<any>();
  const { Products, TotalItems, status } = useSelector(
    (state: RootState) => state.cart
  );

  const [deliType, setDeliType] = useState<"direct" | "store">("direct");

  // ✅ 1. Load from localStorage immediately (no waiting)
  useEffect(() => {
    const cachedCart = localStorage.getItem("pakku_cart");
    if (cachedCart) {
      try {
        const parsed = JSON.parse(cachedCart);
        dispatch(setCartFromCache(parsed));
      } catch (err) {
        console.warn("Failed to parse cached cart:", err);
      }
    }

    // ✅ 2. Then fetch fresh data from server (background)
    dispatch(fetchCart(USER_ID));
  }, [dispatch]);

  // ✅ 3. Save to localStorage whenever cart changes
  useEffect(() => {
    if (Products && Products.length > 0) {
      localStorage.setItem(
        "pakku_cart",
        JSON.stringify({ Products, TotalItems })
      );
    }
  }, [Products, TotalItems]);

  if (status === "loading" && (!Products || Products.length === 0)) {
    return (
      <div className="flex items-center justify-center pt-20">
        <Loading />
      </div>
    );
  }

  if (status === "failed") {
    return (
      <p className="text-center py-20 text-red-400">
        Failed to load your cart. Please try again.
      </p>
    );
  }

  const cart = Array.isArray(Products)
    ? Products.filter((item: any) => item?.Product).map(
        (item: any) => item.Product
      )
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      {/* Back button */}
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
              Your Bag
            </h1>
            <p className="text-white/80 mb-8">
              Items in your bag are not reserved — check out now to make them
              yours.
            </p>

            {cart.length === 0 ? (
              <EmptyCart />
            ) : (
              cart.map((item: any) => (
                <CartItem
                  key={item?.Product?.ID || item.CartProductID}
                  item={item}
                />
              ))
            )}

            {cart.length > 0 && (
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

                      <p className="text-sm text-white/70 mb-2">
                        {option.desc}
                      </p>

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
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <OrderSummary number={TotalItems || 0} deliType={deliType} />
        </div>
      </div>
    </div>
  );
}

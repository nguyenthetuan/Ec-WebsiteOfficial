"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCart,
  setCartFromCache,
  removeFromCart,
} from "@/lib/store/cartSlice";
import { RootState, AppDispatch } from "@/lib/store";
import OrderSummary from "./OrderSummary";
import EmptyCart from "./EmptyCart";
import CartItem from "./CartItem";
import Loading from "../UI/Loading";
import ShippingEstimator from "./ShippingEstimator";

const USER_ID = 1;

export default function Cart() {
  const dispatch = useDispatch<AppDispatch>();
  const { Products, TotalItems, status } = useSelector(
    (state: RootState) => state.cart
  );

  const [deliType, setDeliType] = useState<"direct" | "store">("direct");

  // 🔹 Modal + Delete state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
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

  // 🔹 Handle product removal
  const handleRemoveFromCart = async (productId: number) => {
    setIsDeleting(true);
    setDeleteError("");

    try {
      await dispatch(
        removeFromCart({
          userId: USER_ID,
          productIds: [productId],
        })
      ).unwrap();
      setIsModalOpen(false);
    } catch (err: any) {
      setDeleteError(
        err?.message || "Failed to remove product. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  // ✅ 1. Load cached cart first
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

    // ✅ 2. Fetch fresh data from server
    dispatch(fetchCart(USER_ID));
  }, [dispatch]);

  // ✅ 3. Update cache when cart changes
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
              Your Bag
            </h1>
            <p className="text-white/80 mb-8">
              Items in your bag are not reserved — check out now to make them
              yours.
            </p>

            {/* 🛒 Cart Items */}
            {cart.length === 0 ? (
              <EmptyCart />
            ) : (
              cart.map((item: any) => (
                <CartItem
                  key={item?.Product?.ID || item.CartProductID}
                  item={item}
                  onDelete={() => {
                    setSelectedProductId(item.ID);
                    setIsModalOpen(true);
                  }}
                />
              ))
            )}

            {/* 🚚 Delivery options */}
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

        {/* 💰 Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary
            number={TotalItems || 0}
            deliType={deliType}
            onOpenEstimateShipping={(params) => {
              setEstimateParams(params);
              setIsEstimateOpen(true);
            }}
          />
        </div>
      </div>

      {/* 🧾 Delete Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 text-center w-[320px]">
            <h2 className="text-lg font-bold text-white mb-2">Remove item?</h2>
            <p className="text-white/70 text-sm mb-4">
              Are you sure you want to remove this product from your cart?
            </p>

            {deleteError && (
              <p className="text-red-400 text-sm mb-3">{deleteError}</p>
            )}

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setIsModalOpen(false)}
                disabled={isDeleting}
                className="px-4 py-2 rounded bg-white/10 text-white hover:bg-white/20 transition-all"
              >
                Cancel
              </button>

              <button
                onClick={() => handleRemoveFromCart(selectedProductId!)}
                disabled={isDeleting}
                className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-400 flex items-center justify-center gap-2"
              >
                {isDeleting ? (
                  <>
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>Deleting...</span>
                  </>
                ) : (
                  "Confirm"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {isEstimateOpen && estimateParams && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <ShippingEstimator
            onClose={() => setIsEstimateOpen(false)}
            productId={Array.isArray(Products) && Products.length > 0 ? Products[0]?.Product?.ID : undefined}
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

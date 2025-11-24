"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCart,
  setCartFromCache,
  removeFromCart,
} from "@/lib/store/cartSlice";
import { RootState, AppDispatch } from "@/lib/store";
import EmptyCart from "./EmptyCart";
import CartItem from "./CartItem";
import Loading from "../UI/Loading";
import { ArrowLeft } from "lucide-react";
import ProductCard from "../Shop/ProductCard";
import useSWR from "swr";
import axios from "axios";

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

export default function Cart() {
  const dispatch = useDispatch<AppDispatch>();
  const { Products, TotalItems, status } = useSelector(
    (state: RootState) => state.cart
  );
  const { data: productList, isLoading: productListIsLoading } = useSWR(
    `/api/product/search?pageSize=20&pageIndex=1`,
    fetcher
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const handleRemoveFromCart = async (productId: number) => {
    setIsDeleting(true);
    setDeleteError("");

    try {
      await dispatch(removeFromCart([productId])).unwrap();
      setIsModalOpen(false);
    } catch (err: any) {
      setDeleteError(
        err?.message || "Failed to remove product. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };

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
    dispatch(fetchCart());
  }, [dispatch]);

  useEffect(() => {
    if (Products && Products.length > 0) {
      localStorage.setItem(
        "pakku_cart",
        JSON.stringify({ Products, TotalItems })
      );
    }
  }, [Products, TotalItems]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center pt-20">
        <Loading />
      </div>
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
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      <div className="w-full">
        <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-white mb-2 pixel-font">
            Your cart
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
        </div>
      </div>

      {/* Divider */}
      <div className="my-12 flex items-center justify-center">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
        <div className="mx-4 text-cyan-400/60 text-2xl">✦</div>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
      </div>

      <div className="mt-6 text-white">
        <h3 className="text-2xl font-bold mb-4">Related items</h3>
        {productListIsLoading ? (
          <div className="flex items-center justify-center py-10">
            <Loading />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {productList?.Data?.map((prod: any) => (
              <ProductCard key={prod.ID} item={prod} />
            ))}
          </div>
        )}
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
    </div>
  );
}

// src/components/AddToCartButton.tsx
"use client";

import { useDispatch } from "react-redux";
import { addToCart, fetchCart } from "@/lib/store/cartSlice";
import { useState } from "react";

const USER_ID = 1; // TODO: Replace with real user from auth context

interface Props {
  productId: number;
  className?: string;
}

export default function AddToCartButton({ productId, className = "" }: Props) {
  const dispatch = useDispatch<any>();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      await dispatch(addToCart({ userId: USER_ID, productId })).unwrap();
      await dispatch(fetchCart(USER_ID)); // refresh global cart
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } catch (error) {
      console.error("Failed to add to cart:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={(e: React.MouseEvent<HTMLButtonElement>) => handleAddToCart(e)}
      disabled={loading}
      className={`${className} hover-lift press focus-glow ring-0 px-6 py-3 rounded-lg flex items-center justify-center space-x-1 pixel-button font-medium transition-all duration-200
        ${
          added
            ? "bg-green-400 text-black"
            : loading
            ? "bg-gray-600 text-gray-300 cursor-not-allowed"
            : "bg-gradient-to-r from-cyan-500 to-blue-500 text-black hover:from-cyan-400 hover:to-blue-400"
        }`}
    >
      {loading ? (
        <span className="animate-pulse">ADDING...</span>
      ) : added ? (
        <>
          <span>✓</span>
          <span>ADDED</span>
        </>
      ) : (
        <span>ADD TO CART</span>
      )}
    </button>
  );
}

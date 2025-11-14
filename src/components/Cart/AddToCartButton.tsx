"use client";

import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchCart } from "@/lib/store/cartSlice";
import { useState, useEffect } from "react";
import { RootState } from "@/lib/store";
import { setNotifyMessage } from "@/lib/store/notifySlice";

interface Props {
  productId: number;
  className?: string;
}

export default function AddToCartButton({ productId, className = "" }: Props) {
  const dispatch = useDispatch<any>();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const { notifyMessage } = useSelector((state: RootState) => state.notify);

  const handleAddToCart = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      await dispatch(addToCart(productId)).unwrap();
      await dispatch(fetchCart()).unwrap();
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } catch (error) {
      console.log("error: ", error);
      dispatch(
        setNotifyMessage({
          notifyMessage: typeof error === "string" ? error : "",
          severity: "error",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!notifyMessage) return;
    const timer = setTimeout(() => {
      dispatch(setNotifyMessage({ notifyMessage: "", severity: "success" }));
    }, 3000);
    return () => clearTimeout(timer);
  }, [notifyMessage]);

  return (
    <>
      <button
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => handleAddToCart(e)}
        disabled={loading}
        className={`${className} w-full hover-lift press focus-glow ring-0 px-6 py-3 rounded-lg flex items-center justify-center space-x-2 pixel-button font-medium transition-all duration-200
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
    </>
  );
}

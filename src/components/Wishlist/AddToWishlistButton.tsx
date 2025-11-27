"use client";

import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { setNotifyMessage } from "@/lib/store/notifySlice";
import axios from "axios";
import useSWRMutation from "swr/mutation";

interface Props {
  productId: number;
  className?: string;
}

const post = async (url: string, { arg }) => {
  const res = await axios.post(url, arg);
  return res.data;
};
export default function AddToWishlistButton({
  productId,
  className = "",
}: Props) {
  const { trigger, isMutating, error } = useSWRMutation(
    "/api/wishlist/add",
    post,
    { throwOnError: true }
  );
  const [added, setAdded] = useState(false);

  const dispatch = useDispatch<any>();

  const handleAddToCart = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();

    await trigger({ productId });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  useEffect(() => {
    if (error) {
      console.log("ERROR: ", error);
      dispatch(
        setNotifyMessage({
          notifyMessage: error
            ? error.response.data.message
            : "Failed to add to wishlist",
          severity: "success",
        })
      );
    }
  });

  return (
    <>
      <button
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => handleAddToCart(e)}
        disabled={isMutating}
        className={`${className} hover-lift w-full press focus-glow ring-0 border border-gray-600 text-white px-6 py-3 rounded-lg hover:border-gray-500 transition-all pixel-button font-medium`}
      >
        {isMutating ? (
          <span className="animate-pulse">ADDING...</span>
        ) : added ? (
          <>
            <span>✓</span>
            <span>ADDED</span>
          </>
        ) : (
          <span>ADD TO WISHLIST</span>
        )}
      </button>
    </>
  );
}

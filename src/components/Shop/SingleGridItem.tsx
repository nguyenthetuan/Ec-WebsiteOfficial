"use client";
import React from "react";
import { Product } from "@/types/product";
import { useQuickViewModalContext } from "@/app/context/QuickViewModalContext";
import { updateQuickView } from "@/redux/features/quickView-slice";
import { addItemToCart } from "@/redux/features/cart-slice";
import { addItemToWishlist } from "@/redux/features/wishlist-slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import Link from "next/link";
import Image from "next/image";

const SingleGridItem = ({ item }: { item: Product }) => {
  const { openQuickViewModal } = useQuickViewModalContext();

  const dispatch = useDispatch<AppDispatch>();

  // update the QuickView state
  const handleQuickViewUpdate = () => {
    dispatch(updateQuickView({ ...item }));
  };

  // add to cart
  const handleAddToCart = () => {
    dispatch(
      addItemToCart({
        ...item,
        quantity: 1,
      })
    );
  };

  const handleItemToWishList = () => {
    dispatch(
      addItemToWishlist({
        ...item,
        status: "available",
        quantity: 1,
      })
    );
  };

  return (
    <Link href="/shop-details">
      <div className="shadow-1 bg-white border border-transparent hover:border-blue flex flex-col h-full">
        {/* Product Image */}
        <div className="relative overflow-hidden flex items-center justify-center min-h-[120px] mb-4">
          <Image
            src={item.imgs.previews[0]}
            alt=""
            width={250}
            height={250}
            className="object-contain"
          />
        </div>

        {/* Title */}
        <h3 className="font-medium px-3 text-dark ease-out duration-200 hover:text-blue flex-grow">
          <p className="line-clamp-2 min-h-[48px]">{item.title}</p>
        </h3>

        {/* Price */}
        <span className="flex py-2 px-3 items-center gap-2 font-medium text-lg mt-auto">
          <span className="text-dark">${item.discountedPrice}</span>
          <span className="text-dark-4 line-through">${item.price}</span>
        </span>
      </div>
    </Link>
  );
};

export default SingleGridItem;

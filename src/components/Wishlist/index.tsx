"use client";

import React from "react";
import { useAppSelector } from "@/redux/store";
import SingleItem from "./SingleItem";
import Link from "next/link";
import Button from "../UI/Button";

export const Wishlist = () => {
  const wishlistItems = useAppSelector((state) => state.wishlistReducer.items);

  return (
    <section className="w-full h-full bg-white rounded-xl">
      {/* <!-- wish item --> */}
      {wishlistItems.length === 0 ? (
        <div className="h-full flex flex-col gap-y-6 items-center justify-center border">
          <p className="text-xl text-gray-6 tracking-wider">
            Your wistlist is empty
          </p>
          <Button>
            <Link href="/shop-with-sidebar">Start shopping</Link>
          </Button>
        </div>
      ) : (
        wishlistItems.map((item, key) => <SingleItem item={item} key={key} />)
      )}
    </section>
  );
};

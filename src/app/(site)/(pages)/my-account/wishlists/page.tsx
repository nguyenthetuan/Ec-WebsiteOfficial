"use client";

import React from "react";
import { useAppSelector } from "@/redux/store";
import SingleItem from "./SingleItem";
import Link from "next/link";
import Button from "@/components/UI/Button";

const Page = () => {
  const wishlistItems = useAppSelector((state) => state.wishlistReducer.items);

  return (
    <>
      {/* <!-- wish item --> */}
      {wishlistItems.length === 0 ? (
        <div className="h-full flex flex-col gap-y-6 items-center justify-center">
          <p className="text-xl text-gray-6 tracking-wider">
            Your wistlist is empty
          </p>
          <Button>
            <Link href="/shop-with-sidebar">Start shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="py-10">
          {wishlistItems.map((item, key) => (
            <SingleItem item={item} key={key} />
          ))}
        </div>
      )}
    </>
  );
};

export default Page;

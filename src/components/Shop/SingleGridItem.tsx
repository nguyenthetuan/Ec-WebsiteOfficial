"use client";
import React, { useState } from "react";
import { Product } from "@/types/product";
import Link from "next/link";
import Image from "next/image";
import Skeleton from "../UI/Skeleton";

interface Params {
  item: Product;
}

const SingleGridItem = ({ item }: Params) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <Link href={`/product/${item.ID}`}>
      <div className="shadow-1 bg-white dark:bg-gray-900 border border-transparent hover:border-blue flex flex-col h-full">
        {/* Product Image */}
        <div className="relative overflow-hidden flex items-center justify-center h-[250px] mb-4">
          {/* Skeleton while image loads */}
          {!loaded && (
            <Skeleton
              width={250}
              height={250}
              className="absolute inset-0 w-full h-full rounded-sm"
            />
          )}
          <Image
            src={item.ImageUrl}
            alt={item.Name}
            fill
            sizes="250px"
            className={`object-contain transition-opacity duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            onLoadingComplete={() => setLoaded(true)}
          />
        </div>

        {/* Title */}
        <h3 className="font-medium px-3 text-dark dark:text-white hover:text-blue hover:underline flex-grow">
          <p className="line-clamp-2 min-h-[48px]">{item.Name}</p>
        </h3>

        {/* Price */}
        <span className="flex py-2 px-3 items-center gap-2 font-medium text-lg mt-auto">
          <span className="text-dark dark:text-gray-200">
            ¥{item.Price.toLocaleString()}
          </span>
        </span>
      </div>
    </Link>
  );
};

export default SingleGridItem;

"use client";

import type { Product } from "@/types/product";
import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { generateSlug, getMarketStyle } from "@/utils";
import AddToCartButton from "../Cart/AddToCartButton";

const ProductCard = ({ item }: { item: Product }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [item.ImageUrl]);

  const style = getMarketStyle(item.Market);

  return (
    <Link href={`/${generateSlug(item.Name_EN)}/dp/${item.ID}`}>
      <div className="h-full flex flex-col rounded-2xl transition-all bg-black/30 border border-white/10 backdrop-blur-sm hover-lift focus-glow ring-0 overflow-hidden cursor-pointer hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-400/20 group">
        <div className="relative w-full h-40 sm:h-48 md:h-56 overflow-hidden">
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_1.5s_infinite]" />
            </div>
          )}
          <Image
            src={item.ImageUrl}
            alt={item.Name_EN}
            fill
            sizes="200px"
            loading="lazy"
            className={`object-contain transition-all duration-500 ${
              loaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
            } group-hover:scale-105`}
            onLoad={() => setLoaded(true)}
          />{" "}
          {/* Market badge */}
          <div className="absolute top-2 right-2">
            <div
              className={`${style.color} text-white rounded pixel-badge shadow-lg flex items-center justify-center w-20 h-5`}
            >
              {style.icon.endsWith(".svg") ? (
                <Image
                  src={style.icon}
                  alt={item.Market}
                  width={50}
                  height={50}
                  className="object-contain"
                />
              ) : (
                <span className="text-xs">{style.icon}</span>
              )}
            </div>
          </div>
        </div>

        {/* 🔹 FIXED HEIGHT CONTENT AREA */}
        <div className="p-4 flex flex-col justify-between h-[150px]">
          <h3 className="font-semibold text-white text-sm md:text-base line-clamp-3">
            {item.Name_EN}
          </h3>

          <div>
            <div className="flex items-center">
              <span className="text-lg md:text-xl lg:text-2xl font-bold neo-gradient pixel-font !tracking-wider">
                $
                {item.Price_USD?.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>

            {/* <AddToCartButton productId={item.ID} /> */}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

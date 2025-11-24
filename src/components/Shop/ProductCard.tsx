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
    setLoaded(false); // reset shimmer for new images
  }, [item.ImageUrl]);

  const style = getMarketStyle(item.Market);

  return (
    <Link href={`/${generateSlug(item.Name_EN)}/dp/${item.ID}`}>
      <div className="min-w-[160px] sm:min-w-[180px] md:min-w-[200px]  rounded-2xl transition-all bg-black/30 border border-white/10 backdrop-blur-sm hover-lift focus-glow ring-0 overflow-hidden cursor-pointer hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-400/20 group">
        <div className="relative aspect-[3/4] sm:aspect-[4/3] overflow-hidden group">
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 rounded-sm">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_1.5s_infinite]"></div>
            </div>
          )}

          <Image
            src={item.ImageUrl}
            alt={item.Name}
            fill
            sizes="200px"
            loading="lazy"
            className={`object-contain transition-all duration-500 ease-in-out ${
              loaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
            } group-hover:scale-105`}
            onLoad={() => setLoaded(true)}
          />
        </div>

        <div className="p-3 sm:p-4">
          <h3 className="font-medium text-white mb-2 text-xs sm:text-sm leading-tight pixel-font line-clamp-3 md:line-clamp-2">
            {item.Name_EN}
          </h3>

          <div className="mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-base sm:text-lg font-bold neo-gradient pixel-font">
                ${item?.Price_USD?.toLocaleString()}
              </span>
              <span className="text-base sm:text-lg">🛒</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:space-x-2 space-y-2 md:space-y-0">
            <AddToCartButton
              productId={item.ID}
              className="text-xs sm:text-sm"
            />
            <a
              href={item.Link}
              target="_blank"
              onClick={(e) => e.stopPropagation()}
              className={`${style.color} hover-lift press focus-glow ring-0 text-black rounded text-xs sm:text-sm font-medium transition-colors flex items-center justify-center space-x-1 pixel-button`}
            >
              <div
                className={`${style.color} text-white rounded flex items-center justify-center p-2`}
              >
                <Image
                  src={style.icon}
                  alt={item.Name}
                  width={100}
                  height={100}
                  className="object-contain w-15 "
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

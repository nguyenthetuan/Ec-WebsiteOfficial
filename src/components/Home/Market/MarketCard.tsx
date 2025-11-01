"use client";

import AddToCartButton from "@/components/Cart/AddToCartButton";
import Skeleton from "@/components/UI/Skeleton";
import type { Product } from "@/types/product";
import { generateSlug } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const MARKET_STYLES: Record<string, { color: string; icon: string }> = {
  Rakuten: {
    color: "bg-gradient-to-r from-pink-200 to-white",
    icon: "/images/markets/rakuten.svg",
  },
  Amazon: {
    color: "bg-gradient-to-r from-yellow-400 to-orange-500",
    icon: "/images/markets/amazon.svg",
  },
  Yahoo: {
    color: "bg-gradient-to-r from-purple-200 to-white",
    icon: "/images/markets/yahoo.svg",
  },
  ebay: {
    color: "bg-gradient-to-r from-blue-500 to-green-500",
    icon: "🛍️",
  },
  etsy: {
    color: "bg-gradient-to-r from-orange-500 to-red-400",
    icon: "🎨",
  },
  default: {
    color: "bg-gradient-to-r from-gray-500 to-gray-700",
    icon: "🏬",
  },
};

export default function MarketCard({ item }: { item: Product }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false); // reset shimmer when image changes
  }, [item.ImageUrl]);

  const style = MARKET_STYLES[item.Market] || MARKET_STYLES.default;

  return (
    <Link href={`/${generateSlug(item.Name_EN)}/dp/${item.ID}`}>
      <div
        className="hover-lift press focus-glow ring-0 bg-black/30 border border-white/10 backdrop-blur-sm rounded-xl overflow-hidden hover:shadow-lg hover:border-cyan-400/40 transition-all group cursor-pointer flex-shrink-0 md:w-auto snap-center"
        tabIndex={0}
        role="button"
        aria-label={`View ${item.Name_EN} details`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* 🩶 Skeleton while image loads */}
          {!loaded && (
            <Skeleton
              width={250}
              height={250}
              className="absolute inset-0 w-full h-full rounded-sm"
            />
          )}

          {/* 🖼 Product Image */}
          <Image
            src={item.ImageUrl || "/placeholder.png"}
            alt={item.Name_EN || "Product Image"}
            fill
            sizes="250px"
            className={`object-contain transition-opacity duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            // ✅ Replaced deprecated prop
            onLoad={() => setLoaded(true)}
          />

          {/* 🔖 Discount tag */}
          <div className="absolute top-2 left-2">
            <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold pixel-badge">
              -10%
            </span>
          </div>

          {/* 🏪 Market badge */}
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
                  className={`object-contain transition-opacity duration-300 ${
                    loaded ? "opacity-100" : "opacity-0"
                  }`}
                />
              ) : (
                <span className="text-xs">{style.icon}</span>
              )}
            </div>
          </div>
        </div>

        {/* 📦 Product info */}
        <div className="p-4">
          <h3 className="font-medium text-white mb-2 text-sm leading-tight pixel-font line-clamp-2">
            {item.Name_EN}
          </h3>

          <div className="mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold neo-gradient pixel-font">
                ¥
                {(item.Price * 0.8).toLocaleString(undefined, {
                  maximumFractionDigits: 0,
                })}
              </span>
              <span className="text-sm text-white/50 line-through">
                ¥{item.Price.toLocaleString()}
              </span>
            </div>
          </div>

          <AddToCartButton className="w-full" productId={item.ID} />
        </div>
      </div>
    </Link>
  );
}

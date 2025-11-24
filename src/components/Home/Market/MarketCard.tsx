"use client";

import AddToCartButton from "@/components/Cart/AddToCartButton";
import SafeImage from "@/components/UI/SafeImage";
import Skeleton from "@/components/UI/Skeleton";
import type { Product } from "@/types/product";
import { generateSlug } from "@/utils";
import Image from "next/image";
import Link from "next/link";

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
  eBay: {
    color: "bg-gradient-to-r from-blue-500 to-white",
    icon: "/images/markets/ebay.svg",
  },
  // etsy: {
  //   color: "bg-gradient-to-r from-orange-500 to-red-400",
  //   icon: "🎨",
  // },
  // default: {
  //   color: "bg-gradient-to-r from-gray-500 to-gray-700",
  //   icon: "/images/markets/yahoo.svg",
  // },
};

export default function MarketCard({ item }: { item: Product }) {
  const style = MARKET_STYLES[item.Market] || MARKET_STYLES.default;

  return (
    <Link href={`/${generateSlug(item.Name_EN)}/dp/${item.ID}`}>
      <div className="hover-lift press focus-glow ring-0 bg-black/30 border border-white/10 backdrop-blur-sm rounded-xl overflow-hidden hover:shadow-lg hover:border-cyan-400/40 transition-all group cursor-pointer flex-shrink-0 md:w-auto snap-center h-full">
        {/* 🔹 FIXED HEIGHT IMAGE WRAPPER */}
        <div className="relative w-full h-[180px] overflow-hidden">
          <SafeImage
            src={item.ImageUrl}
            alt={item.Name_EN}
            fill
            sizes="250px"
            className="object-contain"
          />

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
        <div className="p-4 flex flex-col justify-between h-[170px]">
          <h3 className="font-medium text-white text-sm leading-tight pixel-font line-clamp-3">
            {item.Name_EN}
          </h3>

          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-lg font-bold neo-gradient pixel-font">
                $
                {item.Price_USD.toLocaleString(undefined, {
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>

            <AddToCartButton productId={item.ID} />
          </div>
        </div>
      </div>
    </Link>
  );
}

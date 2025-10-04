"use client";

import Skeleton from "@/components/UI/Skeleton";
import type { Product } from "@/types/product";
import { getMarketStyle } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const MarketCard = ({ item }: { item: Product }) => {
  const [loaded, setLoaded] = useState(false);

  const style: Record<string, { color: string; icon: string }> = {
    Rakuten: {
      color: "bg-gradient-to-r from-pink-200 to-white",
      icon: "/images/markets/rakuten.svg",
    },
    Amazon: {
      color: "bg-gradient-to-r from-yellow-400 to-orange-500",
      icon: "/images/markets/amazon.svg",
    },
    ebay: {
      color: "bg-gradient-to-r from-blue-500 to-green-500",
      icon: "🛍️",
    },
    etsy: {
      color: "bg-gradient-to-r from-orange-500 to-red-400",
      icon: "🎨",
    },
    Yahoo: {
      color: "bg-gradient-to-r from-purple-200 to-white",
      icon: "/images/markets/yahoo.svg",
    },
    default: {
      color: "bg-gradient-to-r from-gray-500 to-gray-700",
      icon: "🏬",
    },
  };

  useEffect(() => {
    console.log(style[item.Market]);
  }, [item]);

  return (
    <Link href={`/product/${item.ID}`}>
      <div
        className="hover-lift press focus-glow ring-0 bg-black/30 border border-white/10 backdrop-blur-sm rounded-xl overflow-hidden hover:shadow-lg hover:border-cyan-400/40 transition-all group cursor-pointer flex-shrink-0 w-[280px] md:w-auto snap-center"
        data-evt="product_card_click"
        data-props='{"shop":"rakuten","productId":"rak-001","productTitle":"Nintendo Switch OLED Model White"}'
        tabIndex={0}
        role="button"
        aria-label="View Nintendo Switch OLED Model White details"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* Skeleton while image loads */}
          {!loaded && (
            <Skeleton
              width={250}
              height={250}
              className="absolute inset-0 w-full h-full rounded-sm"
            />
          )}
          <Image
            src={item.ImageUrl || "/image"}
            alt={item.Name}
            fill
            sizes="250px"
            className={`object-contain transition-opacity duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            onLoadingComplete={() => setLoaded(true)}
          />
          <div className="absolute top-2 left-2">
            <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold pixel-badge">
              -10%
            </span>
          </div>
          <div className="absolute top-2 right-2">
            <div
              className={`${
                style[item.Market]?.color
              } text-white rounded pixel-badge shadow-lg flex items-center justify-center w-20 h-5`}
            >
              <Image
                src={style[item.Market]?.icon}
                alt={item.Name}
                width={50}
                height={50}
                className={`object-contain transition-opacity duration-300 ${
                  loaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-medium text-white mb-2 text-sm leading-tight pixel-font line-clamp-2">
            {item.Name}
          </h3>

          {/* <div className="flex items-center space-x-1 mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-star w-3 h-3 text-yellow-400 fill-current"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
        <span className="text-xs text-white/70">4.8</span>
        <span className="text-xs text-white/50">(1250)</span>
      </div> */}

          <div className="mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold neo-gradient pixel-font">
                ¥
                {(item.Price * 0.8).toLocaleString(undefined, {
                  maximumFractionDigits: 0,
                })}
              </span>
              <span className="text-sm text-white/50 line-through">
                ¥{item.Price}
              </span>
            </div>
            {/* <div className="text-xs text-white/60">$253.20 USD</div> */}
          </div>

          <button
            className="btn-primary w-full text-center uppercase pixel-font"
            data-evt="add_to_cart"
            data-props='{"shop":"rakuten","productId":"rak-001","price":37980}'
            aria-label="Add Nintendo Switch OLED Model White to cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-shopping-cart w-4 h-4"
            >
              <circle cx="8" cy="21" r="1"></circle>
              <circle cx="19" cy="21" r="1"></circle>
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
            </svg>
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </Link>
  );
};

export default MarketCard;

"use client";

import type { Product } from "@/types/product";
import Image from "next/image";
import { useState } from "react";
import Skeleton from "../UI/Skeleton";
import Link from "next/link";

export const ProductCard = ({ item }: { item: Product }) => {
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

  return (
    <div className="rounded-2xl transition-all bg-black/30 border border-white/10 backdrop-blur-sm hover-lift focus-glow ring-0  overflow-hidden cursor-pointer hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-400/20 group">
      <Link href={`/product/${item.ID}`}>
        <div className="relative aspect-[4/3] overflow-hidden group">
          {/* Placeholder shimmer */}
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 rounded-sm">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_1.5s_infinite]"></div>
            </div>
          )}

          {/* Real Image */}
          <Image
            src={item.ImageUrl}
            alt={item.Name}
            fill
            sizes="250px"
            className={`object-contain transition-all duration-500 ease-in-out ${
              loaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
            } group-hover:scale-105`}
            onLoadingComplete={() => setLoaded(true)}
          />

          {/* Favorite button */}
          <button className="hover-lift press focus-glow ring-0 absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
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
              className="lucide lucide-heart w-4 h-4 text-gray-800"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
            </svg>
          </button>

          {/* Tag */}
          <div className="absolute top-3 left-3">
            <span className="bg-cyan-500 text-black px-2 py-1 rounded text-xs font-bold pixel-badge">
              🏆 BEST PRICE
            </span>
          </div>

          {/* Hover gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </Link>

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
            <span className="text-lg">🛒</span>
            <span className="text-sm text-white/50 line-through">
              ¥{item.Price.toLocaleString()}
            </span>
          </div>
          <div className="text-xs text-white/60 mt-1 pixel-text">
            Best price from {item.Market}
          </div>
        </div>
        <div className="flex space-x-2">
          <button className="hover-lift press focus-glow ring-0 flex-1 bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-cyan-400/40 py-2 px-3 rounded text-sm font-medium transition-all pixel-button">
            Add to Cart
          </button>
          <a
            href={item.Link}
            target="_blank"
            className={`${
              style[item.Market].color
            } hover-lift press focus-glow ring-0 text-black rounded text-sm font-medium transition-colors flex items-center space-x-1 pixel-button`}
          >
            {/* <Link href={item.Url_Shop}> */}
            <div
              className={`${
                style[item.Market]?.color
              } text-white rounded pixel-badge shadow-lg flex items-center justify-center w-15 h-10`}
            >
              <Image
                src={style[item.Market]?.icon}
                alt={item.Name}
                width={50}
                height={50}
                className="object-contain"
              />
            </div>
            {/* </Link> */}
          </a>
        </div>
      </div>
    </div>
  );
};

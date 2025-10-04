"use client";

import { useEffect } from "react";
import MarketCard from "./MarketCard";
import { useProduct } from "@/hooks/product/useProduct";

export default function Market({
  searchParams,
}: {
  searchParams?: { pageIndex?: string; pageSize?: string; name?: string };
}) {
  const pageIndex = Number(searchParams?.pageIndex || 1);
  const pageSize = Number(searchParams?.pageSize || 8);
  // const data = await getProducts(pageIndex, pageSize, "", searchParams.name);
  const { data, isSuccess } = useProduct({
    pageIndex,
    pageSize,
    market: searchParams.name,
  });

  return (
    <section
      className="py-8"
      data-evt="shop_section_impression"
      data-props='{"shop":"rakuten","productCount":6}'
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-xl shadow-lg">
            🛒
          </div>
          <div>
            <h2 className="text-2xl font-bold text-cyan-400 pixel-font">
              Featured from {searchParams.name}
            </h2>
            <p className="text-white/70 text-sm">
              Handpicked deals and trending items
            </p>
          </div>
        </div>

        <button
          className="hover-lift press focus-glow ring-0 flex items-center space-x-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 transition-all"
          data-evt="view_all_click"
          data-props='{"shop":"rakuten"}'
          aria-label="View all products from Rakuten"
        >
          <span className="font-medium">View All</span>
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
            className="lucide lucide-external-link w-4 h-4"
          >
            <path d="M15 3h6v6"></path>
            <path d="M10 14 21 3"></path>
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
          </svg>
        </button>
      </div>

      {/* Products Grid/Carousel */}
      <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-3 lg:grid-cols-4 md:gap-6 gap-4 pb-4 md:pb-0">
        {/* Example Product Card */}
        {isSuccess &&
          data?.Data?.map((product) => (
            <MarketCard key={product.ID} item={product} />
          ))}
      </div>
    </section>
  );
}

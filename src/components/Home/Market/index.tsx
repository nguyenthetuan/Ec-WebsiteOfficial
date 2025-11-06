"use client";

import useSWR from "swr";
import MarketCard from "./MarketCard";
import Link from "next/link";
import axios from "axios";
import Loading from "@/components/UI/Loading";

const fetcher = (url) => axios.get(url).then((res) => res.data);

export default function Market({ market }: { market: string }) {
  const { data, isLoading, error } = useSWR(
    `/api/product/search?market=${market}&pageIndex=1&pageSize=8`,
    fetcher
  );

  return (
    <section className="py-8" data-evt="shop_section_impression">
      {/* Header always shown */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-xl shadow-lg">
            🛒
          </div>
          <div>
            <h2 className="text-2xl font-bold text-cyan-400 pixel-font">
              Featured from {market}
            </h2>
            <p className="text-white/70 text-sm">
              Handpicked deals and trending items
            </p>
          </div>
        </div>

        <Link href={`/search?market=${market}`}>
          <button
            className="hover-lift press focus-glow ring-0 flex items-center space-x-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 transition-all"
            data-evt="view_all_click"
            data-props={`{"shop":"${market.toLowerCase()}"}`}
            aria-label={`View all products from ${market}`}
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
        </Link>
      </div>

      {/* Products or fallback */}
      {isLoading ? (
        <div className="flex items-center justify-center py-10">
          <Loading />
        </div>
      ) : error ? (
        <div className="border border-red-500/20 bg-red-500/5 text-red-300 py-10 text-center rounded-lg">
          ⚠️ Unable to load products from {market} at the moment.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-6 gap-4 pb-4 md:pb-0">
          {data?.Data?.map((product) => (
            <MarketCard key={product.ID} item={product} />
          ))}
        </div>
      )}
    </section>
  );
}

"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import useSWR from "swr";
import ProductCard from "@/components/Shop/ProductCard";
import Pagination from "@/components/Common/Pagination";
import Loading from "@/components/UI/Loading";
import { Span } from "next/dist/trace";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ProductSearchClient() {
  const searchParams = useSearchParams();

  // Read search params dynamically from URL
  const categoryId = searchParams.get("categoryId") || "0";
  const nameSearch = searchParams.get("nameSearch") || "";
  const market = searchParams.get("market") || "";
  const pageIndex = searchParams.get("pageIndex") || "1";
  const pageSize = searchParams.get("pageSize") || "20";

  const query = useMemo(() => {
    const q = new URLSearchParams({
      categoryId,
      nameSearch,
      market,
      pageIndex,
      pageSize,
    }).toString();
    return `/api/products/search?${q}`;
  }, [categoryId, nameSearch, market, pageIndex, pageSize]);

  // Optimized SWR data fetching
  const { data, error, isLoading } = useSWR(query, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 10000,
    keepPreviousData: true,
  });

  if (isLoading)
    return (
      <div className="flex justify-center py-20">
        <Loading />
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-400 py-20">
        Error loading products.
      </div>
    );

  const products = data?.Data || [];
  const total = data?.totalRow || 0;
  const currentPage = parseInt(pageIndex);
  const perPage = parseInt(pageSize);

  return (
    <div className="relative z-10 max-w-7xl mx-auto lg:px-8 py-8">
      {/* Title */}
      <div className="mb-6">
        {nameSearch ? (
          <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
            Search Results for "{nameSearch}"
          </h2>
        ) : (
          <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
            All Products {market && <span>from "{market}"</span>}
          </h2>
        )}
        <p className="text-white/70 pixel-text">
          Found {total.toLocaleString()} products
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((item: any) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>

      {/* Empty */}
      {products.length === 0 && (
        <div className="col-span-full py-20 text-center text-white text-3xl font-orbitron font-bold tracking-wider">
          No Products Found
        </div>
      )}

      {/* Pagination */}
      <Pagination
        total={total}
        currentPage={currentPage}
        pageSize={perPage}
        searchParams={{
          categoryId,
          nameSearch,
          market,
          pageIndex,
          pageSize,
        }}
      />
    </div>
  );
}

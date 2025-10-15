"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useInView } from "react-intersection-observer";

import { useInfiniteProduct } from "@/hooks/product/useInfiniteProduct";
import { ProductCard } from "../Shop/ProductCard";
import Loading from "../UI/Loading";

const ProductSearch = () => {
  const [pageSize] = useState(20);

  const searchParams = useSearchParams();
  const market = searchParams.get("market");
  const categoryId = searchParams.get("categoryId");
  const nameSearch = searchParams.get("nameSearch");
  const pageIndex = Number(searchParams.get("page")) || 1;

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteProduct({
    market,
    categoryId,
    nameSearch,
    pageSize,
    pageIndex,
  });

  const { ref, inView } = useInView({ rootMargin: "300px", threshold: 0.1 });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Error state UI
  if (isError) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <p className="text-2xl font-bold text-red-500">
          ⚠ Failed to load products.
        </p>
        <p className="text-white/70 mt-2">
          {error?.message || "Something went wrong. Please try again later."}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl px-1 md:px-6 py-12 mx-auto">
      <div className="relative z-10 max-w-7xl mx-auto lg:px-8 py-8">
        {/* Search title */}
        <div className="mb-6">
          {nameSearch && (
            <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
              Search Results for "{nameSearch}"
            </h2>
          )}
          {!isLoading && data?.pages[0]?.totalRow && (
            <p className="text-white/70 pixel-text">
              Found {data.pages[0].totalRow.toLocaleString()} products across
              Japanese marketplaces (JP/EN keyword search supported)
            </p>
          )}
        </div>

        {/* Products grid */}
        <div className="grid grod-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {data?.pages.flatMap((page) =>
            page.Data?.map((item) => <ProductCard key={item.ID} item={item} />)
          )}

          {/* No products found case */}
          {data?.pages.every((page) => page.Data?.length === 0) && (
            <div className="col-span-12 py-20">
              <p className="text-center text-white text-3xl font-orbitron font-bold tracking-wider">
                No Products Found
              </p>
            </div>
          )}
        </div>

        {/* Infinite scroll loading indicator */}
        <div ref={ref} className="my-10 flex justify-center">
          {!isError && (isFetchingNextPage || isLoading) && <Loading />}
        </div>
      </div>
    </div>
  );
};

export default ProductSearch;

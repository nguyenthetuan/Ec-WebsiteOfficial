"use client";

import React, { useEffect, useState } from "react";
import { useProduct } from "@/hooks/product/useProduct";
import { Product } from "@/types/product";
import Pagination from "../Common/Pagination";
import SkeletonGridCard from "./SkeletonGridCard";
import { ProductCard } from "../Shop/ProductCard";
import { useSearchParams } from "next/navigation";
import { useInfiniteProduct } from "@/hooks/product/useInfiniteProduct";
import { useInView } from "react-intersection-observer";
import Skeleton from "../UI/Skeleton";
import Loading from "../UI/Loading";

const ProductSearch = () => {
  const [productStyle, setProductStyle] = useState("grid");
  const [productSidebar, setProductSidebar] = useState(false);

  // const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(20);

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
    isSuccess,
    isLoading,
  } = useInfiniteProduct({
    market,
    categoryId,
    nameSearch,
    pageSize,
    pageIndex,
  });

  const { ref, inView } = useInView({ rootMargin: "300px", threshold: 0.1 });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  useEffect(() => {
    console.log(data);
  }, [isSuccess]);

  return (
    <div className="max-w-7xl px-6 py-12 mx-auto">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          {nameSearch && (
            <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
              Search Results for {nameSearch}
            </h2>
          )}
          {(!isFetchingNextPage || !isLoading) && (
            <p className="text-white/70 pixel-text">
              Found {data?.pages[0]?.totalRow?.toLocaleString()} products across
              Japanese marketplaces (JP/EN keyword search supported)
            </p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data?.pages.flatMap((page) =>
            page.Data?.map((item) => <ProductCard key={item.ID} item={item} />)
          )}
          {data?.pages.flatMap(
            (page) =>
              page.Data?.length === 0 && (
                <div className="col-span-12 py-20">
                  <p className="text-center text-white text-3xl font-orbitron font-bold tracking-wider">
                    No Products Found
                  </p>
                </div>
              )
          )}
        </div>
        <div ref={ref} className="my-10 flex justify-center">
          {(isFetchingNextPage || isLoading) && <Loading />}
        </div>
      </div>
    </div>
  );
};

export default ProductSearch;

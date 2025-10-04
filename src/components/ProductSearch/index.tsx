"use client";

import React, { useEffect, useState } from "react";
import { useProduct } from "@/hooks/product/useProduct";
import { Product } from "@/types/product";
import Pagination from "../Common/Pagination";
import SkeletonGridCard from "./SkeletonGridCard";
import { ProductCard } from "../Shop/ProductCard";
import { useSearchParams } from "next/navigation";

const ProductSearch = () => {
  const [productStyle, setProductStyle] = useState("grid");
  const [productSidebar, setProductSidebar] = useState(false);

  // const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(50);

  const searchParams = useSearchParams();

  const market = searchParams.get("market");
  const categoryId = searchParams.get("categoryId");
  const nameSearch = searchParams.get("nameSearch");
  const pageIndex = Number(searchParams.get("page")) || 1;

  const { data, isLoading, isSuccess, isError } = useProduct({
    market,
    categoryId,
    nameSearch,
    pageSize,
    pageIndex,
  });

  useEffect(() => {
    console.log(data);
  }, [isSuccess]);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
      <div className="max-w-[1150px] px-6 py-12 mx-auto">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            {nameSearch && (
              <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
                Search Results for {nameSearch}
              </h2>
            )}
            <p className="text-white/70 pixel-text">
              Found {data?.totalRow?.toLocaleString()} products across Japanese
              marketplaces (JP/EN keyword search supported)
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Example product card */}
            {data?.Data?.map((item) => (
              <ProductCard item={item} />
            ))}

            {/* Duplicate this card for other products */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductSearch;

"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useEffect, useState } from "react";
import useSWR from "swr";
import ProductCard from "@/components/Shop/ProductCard";
import Pagination from "@/components/Common/Pagination";
import Loading from "@/components/UI/Loading";
import axios from "axios";
import NotFoundResults from "../Common/NotFoundResults";
import Image from "next/image";

const fetcher = (url: string) => axios.get(url).then((res) => res.data);
// const photoSearchFetcher = async ([key, imageFile]: [string, File | null]) => {
//   if (!imageFile) {
//     throw new Error("Image file is required for photo search");
//   }

//   const formData = new FormData();
//   formData.append("SearchType", "photo");
//   formData.append("ImageFile", imageFile);
//   const url = new URL(key, window.location.origin);
//   formData.append("pageIndex", url.searchParams.get("pageIndex") || "1");
//   formData.append("pageSize", url.searchParams.get("pageSize") || "20");

//   const response = await fetch("http://207.148.66.204:8001/api/findPhoto", {
//     method: "POST",
//     body: formData,
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });

//   return response.data.Data;
// };
const photoSearchFetcher = async ([key, imageFile]: [string, File]) => {
  const formData = new FormData();
  formData.append("SearchType", "photo");
  formData.append("ImageFile", imageFile);

  const url = new URL(key, window.location.origin);
  formData.append("pageIndex", url.searchParams.get("pageIndex") || "1");
  formData.append("pageSize", url.searchParams.get("pageSize") || "20");

  const response = await fetch("http://207.148.66.204:8001/api/findPhoto", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Photo search failed");
  }

  const result = await response.json();
  return result.data.Data;
};
export default function ProductSearch() {
  const searchParams = useSearchParams();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Read search params dynamically from URL
  const categoryId = searchParams.get("categoryId") || "0";
  const nameSearch = searchParams.get("nameSearch") || "";
  const market = searchParams.get("market") || "";
  const pageIndex = searchParams.get("pageIndex") || "1";
  const pageSize = searchParams.get("pageSize") || "20";
  const searchType = searchParams.get("searchType") || ""; // "photo", "word", "category", "url"
  const imageId = searchParams.get("imageId") || ""; // Nếu đã upload và có imageId

  // ✅ Lấy image từ localStorage nếu có (từ màn hình photo search)
  useEffect(() => {
    if (searchType === "photo") {
      const savedImageData = localStorage.getItem("searchImageData");
      const savedImageFile = localStorage.getItem("searchImageFile");

      if (savedImageData && savedImageFile) {
        setImagePreview(savedImageData);
        // Convert base64 back to File
        try {
          const fileData = JSON.parse(savedImageFile);
          fetch(savedImageData)
            .then((res) => res.blob())
            .then((blob) => {
              const file = new File([blob], fileData.name || "image.jpg", {
                type: fileData.type || "image/jpeg",
              });
              setImageFile(file);
            })
            .catch((e) => {
              console.error("Error converting image:", e);
            });
        } catch (e) {
          console.error("Error parsing saved image:", e);
        }
      }
    }
  }, [searchType]);

  // ✅ Query key cho SWR
  const queryKey = useMemo(() => {
    if (searchType === "photo") {
      // Photo search: dùng POST với FormData
      const q = new URLSearchParams({
        searchType: "photo",
        pageIndex,
        pageSize,
      }).toString();
      return `/api/product/search?${q}`;
    }

    // Word search: dùng GET
    const q = new URLSearchParams({
      categoryId,
      nameSearch,
      market,
      pageIndex,
      pageSize,
    }).toString();
    return `/api/product/search?${q}`;
  }, [categoryId, nameSearch, market, pageIndex, pageSize, searchType]);

  // ✅ SWR data fetching - dùng fetcher khác nhau cho photo vs word search
  const { data, error, isLoading } = useSWR(
    searchType === "photo" && imageFile ? [queryKey, imageFile] : queryKey,
    searchType === "photo" && imageFile ? photoSearchFetcher : fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 10000,
      keepPreviousData: true,
    }
  );

  if (isLoading)
    return (
      <div className="flex justify-center py-20">
        <Loading />
      </div>
    );

  if ( data == null)
    return (
      <div className="text-center text-red-400 py-20">
        Error loading products.
      </div>
    );

  console.log("data", data);

  const products = data?.Data?.Data || data?.Data  ||data ||[];
  const total = data?.totalRow || 0;
  const currentPage = parseInt(pageIndex);
  const perPage = parseInt(pageSize);

  return (
    <div className="relative z-10 max-w-7xl mx-auto lg:px-8 py-8">
      {/* Title */}
      <div className="mb-6">
        {searchType === "photo" && imagePreview ? (
          <>
            <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
              Photo Search Results
            </h2>
            <div className="flex items-center gap-4 mb-4">
              <Image
                src={imagePreview}
                alt="Search image"
                className="w-24 h-24 object-cover rounded-lg border border-white/20"
                width={100}
                height={100}
              />
              <p className="text-white/70 pixel-text">Searching by image...</p>
            </div>
          </>
        ) : nameSearch ? (
          <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
            Search Results for &quot;{nameSearch}&quot;
          </h2>
        ) : (
          <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
            All Products {market && <span>from &quot;{market}&quot;</span>}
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
      {products.length === 0 && <NotFoundResults />}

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
          searchType,
          ...(imageId && { imageId }),
        }}
      />
    </div>
  );
}

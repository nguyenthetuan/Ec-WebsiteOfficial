"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useEffect, useState } from "react";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import ProductCard from "@/components/Shop/ProductCard";
import Pagination from "@/components/Common/Pagination";
import Loading from "@/components/UI/Loading";
import NotFoundResults from "../Common/NotFoundResults";
import Image from "next/image";
import axios from "axios";

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

const post = async (url: string, { arg }: any) => {
  const formData = new FormData();
  formData.append("SearchType", "photo");
  formData.append("ImageFile", arg.file);

  const res = await axios.post(url, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

export default function ProductSearch() {
  const searchParams = useSearchParams();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const categoryId = searchParams.get("categoryId") || "0";
  const nameSearch = searchParams.get("nameSearch") || "";
  const market = searchParams.get("market") || "";
  const pageIndex = searchParams.get("pageIndex") || "1";
  const pageSize = searchParams.get("pageSize") || "40";
  const searchType = searchParams.get("searchType") || "";
  const imageId = searchParams.get("imageId") || "";

  // 🟦 READ image from localStorage if type = photo
  useEffect(() => {
    if (searchType !== "photo") return;

    const savedImageData = localStorage.getItem("searchImageData");
    const savedMeta = localStorage.getItem("searchImageFile");

    if (savedImageData && savedMeta) {
      setImagePreview(savedImageData);

      const meta = JSON.parse(savedMeta);
      fetch(savedImageData)
        .then((res) => res.blob())
        .then((blob) => {
          const file = new File([blob], meta.name, { type: meta.type });
          setImageFile(file);
        });
    }
  }, [searchType]);

  // 🟦 Trigger for PHOTO SEARCH (POST)
  const { trigger: runPhotoSearch } = useSWRMutation(
    `/api/product/search/by-image?pageSize=${pageSize}&pageIndex=${pageIndex}`,
    post
  );

  // 🟦 Build GET query key
  const queryKey = useMemo(() => {
    // Photo search uses POST, not GET
    if (searchType === "photo") return null;

    const q = new URLSearchParams({
      categoryId,
      nameSearch,
      market,
      pageIndex,
      pageSize,
    }).toString();

    return `/api/product/search?${q}`;
  }, [categoryId, nameSearch, market, pageIndex, pageSize, searchType]);

  // 🟦 Load data via SWR (GET search)
  const { data: wordSearchData, isLoading: isWordLoading } = useSWR(
    queryKey,
    queryKey ? fetcher : null,
    {
      revalidateOnFocus: false,
    }
  );

  // 🟦 Load DATA for PHOTO SEARCH (POST search)
  const [photoData, setPhotoData] = useState<any>(null);
  const [isPhotoLoading, setIsPhotoLoading] = useState(false);

  useEffect(() => {
    if (searchType !== "photo") return;
    if (!imageFile) return;

    (async () => {
      setIsPhotoLoading(true);
      try {
        const res = await runPhotoSearch({
          file: imageFile,
        });

        setPhotoData(res?.Data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsPhotoLoading(false);
      }
    })();
  }, [searchType, imageFile, pageIndex, pageSize, runPhotoSearch]);

  // 🟦 Final data
  const data = searchType === "photo" ? photoData : wordSearchData;

  if (isWordLoading || isPhotoLoading)
    return (
      <div className="flex justify-center py-20">
        <Loading />
      </div>
    );

  if (!data)
    return (
      <div className="text-center text-red-400 py-20">
        Error loading products.
      </div>
    );

  const products = data?.Data?.Data || data?.Data || data || [];
  const total = data?.totalRow || 0;
  const currentPage = parseInt(pageIndex);
  const perPage = parseInt(pageSize);

  console.log("DATA FROM PRODUCTS SEARCH: ", wordSearchData);

  return (
    <div className="relative z-10 max-w-7xl mx-auto lg:px-8 py-8">
      <div className="mb-6 px-4">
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
              <p className="text-white/70 pixel-text">Searching by image…</p>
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

      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 px-4">
        {products.map((p: any) => (
          <ProductCard key={p.id} item={p} />
        ))}
      </div>

      {products.length === 0 && <NotFoundResults />}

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

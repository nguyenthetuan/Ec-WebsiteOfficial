"use client";

import useSWR from "swr";
import axios from "axios";
import Image from "next/image";
import { Ban, CircleCheckBig } from "lucide-react";
import AddToCartButton from "@/components/Cart/AddToCartButton";
import Skeleton from "@/components/UI/Skeleton";
import { getMarketStyle } from "@/utils";
import { Product } from "@/types/product";

const fetcher = async (url: string) => {
  const res = await axios.get(url);
  return res.data;
};

export default function ProductDetail({ id }: { id: string }) {
  const { data, error, isLoading } = useSWR(
    id ? `/api/product/${id}` : null,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 30000 }
  );

  const product: Product | null = data?.data?.Data ?? null;
  const isError = !!error;
  const isLoadingState = isLoading || !product;
  const linkBtn = product ? getMarketStyle(product.Market || "Rakuten") : null;

  return (
    <main>
      <section className="overflow-hidden relative p-24 lg:pt-10 xl:pt-14">
        <div className="mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex flex-col lg:flex-row gap-7.5 xl:gap-17.5">
            {/* 🖼 Product Image */}
            <div className="lg:max-w-[600px] w-full">
              <div className="relative w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[600px] rounded-lg shadow-1 bg-gray-2 flex items-center justify-center">
                {isLoadingState ? (
                  <Skeleton
                    width={600}
                    height={600}
                    className="absolute inset-0 w-full h-full rounded-sm"
                  />
                ) : product?.ImageUrl ? (
                  <Image
                    src={product.ImageUrl}
                    alt={product.Name || "Product Image"}
                    fill
                    sizes="600px"
                    className="object-contain rounded-md"
                  />
                ) : (
                  <div className="text-red-400">Failed to load image</div>
                )}
              </div>
            </div>

            {/* 📄 Product Details */}
            <div className="max-w-[700px] w-full">
              <div className="flex items-center justify-between mb-3">
                {isLoadingState ? (
                  <>
                    <Skeleton width={500} height={24} className="rounded-lg" />
                    <Skeleton width={350} height={24} className="rounded-lg" />
                  </>
                ) : (
                  <h2 className="font-semibold text-white">
                    {product?.Name_EN || product?.Name}
                  </h2>
                )}
              </div>

              {/* Stock */}
              <div className="flex flex-wrap items-center gap-5.5 mb-4.5">
                {product ? (
                  product.Stock ? (
                    <div className="flex items-center gap-1.5">
                      <CircleCheckBig className="text-green" />
                      <span className="text-green">In Stock</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <Ban className="text-red" />
                      <span className="text-red">Out of Stock</span>
                    </div>
                  )
                ) : (
                  <Skeleton width={120} height={26} className="rounded-lg" />
                )}
              </div>

              {/* Price */}
              <h3 className="font-medium text-custom-1 mb-4.5">
                {product ? (
                  <span className="text-xl sm:text-3xl xl:text-4xl tracking-wider text-blue">
                    <span className="text-sm xl:text-lg">¥</span>
                    {product.Price?.toLocaleString()}
                  </span>
                ) : (
                  <Skeleton width={200} height={45} className="rounded-lg" />
                )}
              </h3>

              {/* Brand & Condition */}
              <div className="space-y-4 mb-6">
                {product ? (
                  <>
                    <div>
                      <span className="text-gray-400">Brand:</span>
                      <span className="text-white ml-2">{product.Brand}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Condition:</span>
                      <span
                        className={`${
                          product.Condition?.toLowerCase() === "new"
                            ? "text-green-400"
                            : "text-orange-400"
                        } ml-2`}
                      >
                        {product.Condition?.toUpperCase()}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <Skeleton width={300} height={25} className="rounded-lg" />
                    <Skeleton width={280} height={25} className="rounded-lg" />
                  </>
                )}
              </div>

              {/* Buttons */}
              <div className="mt-20 flex flex-wrap items-center gap-4.5">
                {product ? (
                  <>
                    <AddToCartButton productId={product.ID} />
                    {linkBtn && (
                      <a
                        href={product.Link}
                        target="_blank"
                        className={`${linkBtn.color} hover-lift press focus-glow ring-0 text-black rounded text-sm font-medium transition-colors flex items-center space-x-1 pixel-button`}
                      >
                        <div
                          className={`${linkBtn.color} text-white rounded pixel-badge shadow-lg flex items-center justify-center w-20 h-14`}
                        >
                          <Image
                            src={linkBtn.icon}
                            alt="store-icon"
                            width={50}
                            height={50}
                            className="object-contain"
                          />
                        </div>
                      </a>
                    )}
                    <button className="hover-lift press focus-glow ring-0 border border-gray-600 text-white px-6 py-3 rounded-lg hover:border-gray-500 transition-all pixel-button font-medium">
                      ADD TO WISHLIST
                    </button>
                  </>
                ) : (
                  <>
                    <Skeleton
                      width={130}
                      height={40}
                      className="rounded-full"
                    />
                    <Skeleton width={170} height={54} className="rounded-lg" />
                    <Skeleton width={70} height={54} className="rounded-lg" />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-12.5 text-white">
            <h3 className="text-xl font-bold mb-4">Product Description</h3>
            {product ? (
              <p className="text-lg">{product.Description}</p>
            ) : (
              <Skeleton width={600} height={150} className="rounded-lg" />
            )}
          </div>

          {isError && (
            <div className="mt-6 text-red-400">Error loading product data.</div>
          )}
        </div>
      </section>
    </main>
  );
}

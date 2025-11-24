"use client";

import Image from "next/image";
import { Ban, CircleCheckBig, Star } from "lucide-react";
import AddToCartButton from "@/components/Cart/AddToCartButton";
import SafeImage from "../UI/SafeImage";
import ProductReviews from "./ProductReviews";
import axios from "axios";
import ProductDetailSkeleton from "./ProductDetailSkeleton";
import useSWR from "swr";
import { getMarketStyle } from "@/utils";
import { useEffect } from "react";
import AddToWishlistButton from "../Wishlist/AddToWishlistButton";
import Link from "next/link";
import ProductCard from "../Shop/ProductCard";
import Loading from "../UI/Loading";

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

export default function ProductDetail({ id }: { id: string }) {
  const { data, isLoading } = useSWR(`/api/product/${id}`, fetcher, {
    revalidateOnFocus: false,
  });
  const { data: productList, isLoading: productListIsLoading } = useSWR(
    `/api/product/search?pageSize=20&pageIndex=1`,
    fetcher
  );

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  const product = data?.data?.Data;
  const linkBtn = product ? getMarketStyle(product.Market || "Rakuten") : null;

  return (
    <main>
      <section className="overflow-hidden relative px-4 sm:px-6 lg:px-12 xl:px-24 py-10">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 🖼 Product Image */}
            <div className="bg-white/5 border border-white/10 p-4 sm:p-6 rounded-xl">
              <div className="relative w-full aspect-square rounded-lg shadow-lg bg-gray-900 flex items-center justify-center">
                <SafeImage
                  src={product?.ImageUrl}
                  alt={product?.Name_EN}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain rounded-md"
                />
              </div>
            </div>

            {/* 📄 Product Details */}
            <div className="bg-white/5 border border-white/10 p-4 sm:p-6 rounded-xl flex flex-col justify-between">
              <div>
                <h2 className="font-semibold text-white text-lg sm:text-2xl mb-3">
                  {product?.Name_EN || product?.Name}
                </h2>

                {/* Stock */}
                <div className="flex flex-wrap items-center gap-4 mb-3">
                  {product?.Stock ? (
                    <div className="flex items-center gap-1.5 text-green-400">
                      <CircleCheckBig className="w-5 h-5" />
                      <span>In Stock</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-red-400">
                      <Ban className="w-5 h-5" />
                      <span>Out of Stock</span>
                    </div>
                  )}
                </div>

                {/* Price */}
                <h3 className="font-medium text-custom-1 mb-4">
                  <span className="text-2xl sm:text-4xl text-cyan-400 tracking-wider">
                    <span className="text-sm sm:text-lg">$</span>
                    {product?.Price_USD?.toLocaleString()}
                  </span>
                </h3>

                {/* Brand & Condition */}
                <div className="space-y-2 mb-6 text-sm sm:text-base">
                  <div>
                    <span className="text-gray-400">Brand:</span>
                    <span className="text-white ml-2">
                      {product?.Brand || "No brand"}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Condition:</span>
                    <span
                      className={`ml-2 ${
                        product?.Condition?.toLowerCase() === "new"
                          ? "text-green-400"
                          : "text-orange-400"
                      }`}
                    >
                      {product?.Condition?.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 mx-auto md:mx-0 flex flex-col flex-wrap items-center gap-4 w-full max-w-xs">
                <AddToCartButton productId={product?.ID} />
                {linkBtn && (
                  <a
                    href={product?.Link}
                    target="_blank"
                    className={`${linkBtn.color} w-full hover-lift press focus-glow ring-0 text-black rounded text-sm font-medium transition-all flex items-center space-x-1 pixel-button`}
                  >
                    <div
                      className={`${linkBtn.color} text-white rounded pixel-badge shadow-lg flex items-center justify-center w-full p-2`}
                    >
                      <Image
                        src={linkBtn.icon}
                        alt="store-icon"
                        width={100}
                        height={100}
                        className="object-contain"
                      />
                    </div>
                  </a>
                )}
                <AddToWishlistButton productId={product?.ID} className="mt-2" />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-xl text-white">
            <h3 className="text-xl font-bold mb-4">Product Description</h3>
            <p className="text-base sm:text-lg leading-relaxed">
              {product?.Description_EN || "This product has no description"}
            </p>
          </div>

          {/* Divider */}
          <div className="my-12 flex items-center justify-center">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
            <div className="mx-4 text-cyan-400/60 text-2xl">✦</div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
          </div>

          {/* Reviews Section */}
          <div className="text-center mb-6">
            <div className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-cyan-500/10 border-2 border-cyan-400/30 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent flex items-center justify-center gap-2 sm:gap-3">
                <Star className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 fill-cyan-500" />
                Customer Reviews
                <Star className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 fill-cyan-500" />
              </h3>
              <p className="text-white/60 mt-2 text-sm">
                Real feedback from customers who purchased through Pakku
              </p>
            </div>
          </div>

          <ProductReviews productId={product?.ID} />

          <div className="bg-white/5 border-white/10 p-6 mt-6">
            <div className="text-center">
              <p className="text-white/60 text-sm">
                📝 Only verified purchasers can write reviews. After receiving
                your order, you can submit a review from your{" "}
                <Link
                  href="/account/orders"
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  Order History
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="my-12 flex items-center justify-center">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
            <div className="mx-4 text-cyan-400/60 text-2xl">✦</div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
          </div>

          <div className="mt-6 text-white">
            <h3 className="text-2xl font-bold mb-4">Related items</h3>
            {productListIsLoading ? (
              <div className="flex items-center justify-center py-10">
                <Loading />
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {productList?.Data?.map((prod: any) => (
                  <ProductCard key={prod.ID} item={prod} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

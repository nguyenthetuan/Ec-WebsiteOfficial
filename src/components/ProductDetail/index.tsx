"use client";

import Image from "next/image";
import { Ban, CircleCheckBig, Star, User } from "lucide-react";
import AddToCartButton from "@/components/Cart/AddToCartButton";
import { getMarketStyle } from "@/utils";
import { Product } from "@/types/product";
import { Review } from "@/types/review";
import RatingStar from "../Common/RatingStar";
import { useEffect } from "react";
import Notify from "../Common/Notify";
import SafeImage from "../UI/SafeImage";

interface Props {
  product: Product;
  reviews: Review[];
}

export default function ProductDetail({ product, reviews }: Props) {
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
                  src={product.ImageUrl}
                  alt={product.Name}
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
                  {product.Stock ? (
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
                    <span className="text-sm sm:text-lg">¥</span>
                    {product.Price?.toLocaleString()}
                  </span>
                </h3>

                {/* Brand & Condition */}
                <div className="space-y-2 mb-6 text-sm sm:text-base">
                  <div>
                    <span className="text-gray-400">Brand:</span>
                    <span className="text-white ml-2">
                      {product.Brand || "No brand"}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Condition:</span>
                    <span
                      className={`ml-2 ${
                        product.Condition?.toLowerCase() === "new"
                          ? "text-green-400"
                          : "text-orange-400"
                      }`}
                    >
                      {product.Condition?.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 mx-auto md:mx-0 flex flex-col flex-wrap items-center gap-4 w-full max-w-xs">
                <AddToCartButton productId={product.ID} />
                {linkBtn && (
                  <a
                    href={product.Link}
                    target="_blank"
                    className={`${linkBtn.color} w-full hover-lift press focus-glow ring-0 text-black rounded text-sm font-medium transition-all flex items-center space-x-1 pixel-button`}
                  >
                    <div
                      className={`${linkBtn.color} text-white rounded pixel-badge shadow-lg flex items-center justify-center w-full px-2 h-12`}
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
                <button className="hover-lift w-full press focus-glow ring-0 border border-gray-600 text-white px-6 py-3 rounded-lg hover:border-gray-500 transition-all pixel-button font-medium">
                  ADD TO WISHLIST
                </button>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-xl text-white">
            <h3 className="text-xl font-bold mb-4">Product Description</h3>
            <p className="text-base sm:text-lg leading-relaxed">
              {product.Description_EN || "This product has no description"}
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

          <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-2 border-cyan-400/20 rounded-2xl p-6 sm:p-8 space-y-6 backdrop-blur-sm">
            {reviews.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-xl">No review for this product.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* LEFT SUMMARY PANEL */}
                <div className="lg:col-span-1 bg-white/5 rounded-xl p-5 sm:p-6 space-y-4">
                  <div className="text-center">
                    <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                      4.8
                    </div>
                    <p className="text-sm text-white/60">Based on 4 reviews</p>
                  </div>
                  <div className="flex justify-center">
                    <RatingStar rating={4.8} />
                  </div>
                </div>

                {/* RIGHT REVIEWS LIST */}
                <div className="lg:col-span-2 space-y-4">
                  {reviews?.map((review, i) => (
                    <div
                      key={i}
                      className="bg-white/5 rounded-xl p-5 sm:p-6 border border-white/5 hover:border-cyan-400/20 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-0 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-medium text-white break-all">
                              {review.UserName}
                            </p>
                            <p className="text-xs text-white/50">
                              {new Date(
                                review.CreatedDate
                              ).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <RatingStar rating={review.Rating} size={18} />
                      </div>
                      <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                        {review.Comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import Image from "next/image";
import { Ban, CircleCheckBig } from "lucide-react";
import AddToCartButton from "@/components/Cart/AddToCartButton";
import { getMarketStyle } from "@/utils";
import { Product } from "@/types/product";

export default function ProductDetail({ product }: { product: Product }) {
  const linkBtn = product ? getMarketStyle(product.Market || "Rakuten") : null;

  return (
    <main>
      <section className="overflow-hidden relative p-24 lg:pt-10 xl:pt-14">
        <div className="mx-auto px-4 sm:px-8 xl:px-0">
          <div className="grid grid-cols-12 gap-6">
            {/* 🖼 Product Image */}
            <div className="col-span-12 md:col-span-6 bg-white/5 border-white/10 p-6">
              <div className="relative w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[600px] rounded-lg shadow-1 bg-gray-2 flex items-center justify-center">
                <Image
                  src={product.ImageUrl}
                  alt={product.Name || "Product Image"}
                  fill
                  sizes="600px"
                  className="object-contain rounded-md"
                />
              </div>
            </div>

            {/* 📄 Product Details */}
            <div className="col-span-12 md:col-span-6 bg-white/5 border-white/10 p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-white text-xl">
                  {product?.Name_EN || product?.Name}
                </h2>
              </div>

              {/* Stock */}
              <div className="flex flex-wrap items-center gap-5.5 mb-4.5">
                {product.Stock ? (
                  <div className="flex items-center gap-1.5">
                    <CircleCheckBig className="text-green" />
                    <span className="text-green">In Stock</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <Ban className="text-red" />
                    <span className="text-red">Out of Stock</span>
                  </div>
                )}
              </div>

              {/* Price */}
              <h3 className="font-medium text-custom-1 mb-4.5">
                <span className="text-xl sm:text-3xl xl:text-4xl tracking-wider text-blue">
                  <span className="text-sm xl:text-lg">¥</span>
                  {product.Price?.toLocaleString()}
                </span>
              </h3>

              {/* Brand & Condition */}
              <div className="space-y-4 mb-6">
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
              </div>

              {/* Buttons */}
              <div className="mt-20 flex flex-wrap items-center gap-4.5">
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
              </div>
            </div>

            {/* Description */}
            <div className="col-span-12 text-white bg-white/5 border-white/10 p-6">
              <h3 className="text-xl font-bold mb-4">Product Description</h3>
              <p className="text-lg">{product.Description_EN}</p>
            </div>

            <div className="col-span-12">
              <div className="my-12 flex items-center justify-center">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
                <div className="mx-4 text-cyan-400/60 text-2xl">✦</div>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

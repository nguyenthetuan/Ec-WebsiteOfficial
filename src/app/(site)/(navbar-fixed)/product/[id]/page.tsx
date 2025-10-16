import AddToCartButton from "@/components/Cart/AddToCartButton";
import ShopDetails from "@/components/ShopDetails";
import Alert from "@/components/UI/Alert";
import Skeleton from "@/components/UI/Skeleton";
import { getProductDetail } from "@/lib/api/products";
import { Metadata } from "next";
import Image from "next/image";
import { Ban, CircleCheckBig } from "lucide-react";
import { getMarketStyle } from "@/utils";
import { Product } from "@/types/product";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pakku.example.com";

/* -----------------------------  METADATA  ----------------------------- */
export async function generateMetadata(
  props: { params: Promise<{ id: string }> } | { params: { id: string } }
): Promise<Metadata> {
  // Handle Next.js 15 async params
  // @ts-ignore
  const paramsObj = "then" in props.params ? await props.params : props.params;
  const id = paramsObj.id;

  const product = (await getProductDetail(Number(id))).Data;
  if (!product) {
    return {
      title: "Product not found | Pakku",
      description: "This product could not be found.",
      robots: { index: false },
    };
  }

  const title = product.Name_EN || product.Name || "Product";
  const desc =
    product.Description_EN ||
    product.Description?.slice(0, 160) ||
    `Buy ${title} on Pakku.`;

  const url = `${SITE_URL}/product/${id}`;
  const images = product.ImageUrl ? [product.ImageUrl] : [];

  return {
    title: `${title} | Pakku`,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${title} | Pakku`,
      description: desc,
      siteName: "Pakku",
      images: images.map((u) => ({ url: u })),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Pakku`,
      description: desc,
      images,
    },
  };
}

/* -----------------------------  PAGE  ----------------------------- */
export default async function ProductDetailPage(
  props: { params: Promise<{ id: string }> } | { params: { id: string } }
) {
  // Handle async params for Next 15
  // @ts-ignore
  const paramsObj = "then" in props.params ? await props.params : props.params;
  const id = Number(paramsObj.id);

  // Fetch product
  const product: Product = (await getProductDetail(id)).Data;
  const linkBtn = getMarketStyle(product?.Market || "Rakuten");

  // Simulate loading/error state (this is SSR, so you can show Skeletons if product null)
  const isLoading = !product;
  const isError = !product;
  const isAlertOpen = false;
  const loaded = !!product;

  return (
    <main>
      <section className="overflow-hidden relative p-24 lg:pt-10 xl:pt-14">
        <div className="mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex flex-col lg:flex-row gap-7.5 xl:gap-17.5">
            {/* 🖼 Product Image */}
            <div className="lg:max-w-[600px] w-full">
              <div className="relative w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[600px] rounded-lg shadow-1 bg-gray-2 flex items-center justify-center">
                {isLoading ? (
                  <Skeleton
                    width={600}
                    height={600}
                    className="absolute inset-0 w-full h-full rounded-sm"
                  />
                ) : product ? (
                  <>
                    {!loaded && (
                      <Skeleton
                        width={600}
                        height={600}
                        className="absolute inset-0 w-full h-full rounded-sm"
                      />
                    )}
                    <Image
                      src={product.ImageUrl || "/image"}
                      alt={product.Name || "image"}
                      fill
                      sizes="600px"
                      className={`object-contain transition-opacity duration-300 rounded-md ${
                        loaded ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </>
                ) : (
                  <div className="text-red-400">Failed to load image</div>
                )}
              </div>
            </div>

            {/* 📄 Product Details */}
            <div className="max-w-[700px] w-full">
              {/* Title */}
              <div className="flex items-center justify-between mb-3">
                {isLoading ? (
                  <>
                    <Skeleton
                      width={500}
                      height={24}
                      className="rounded-lg mb-2"
                    />
                    <Skeleton width={350} height={24} className="rounded-lg" />
                  </>
                ) : product ? (
                  <h2 className="font-semibold text-white">
                    {product.Name_EN}
                  </h2>
                ) : (
                  <span className="text-red-400">Product not found</span>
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

              {/* Description Summary */}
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

              {/* Action Buttons */}
              <div className="mt-20 flex flex-wrap items-center gap-4.5">
                {product ? (
                  <>
                    <AddToCartButton productId={product.ID} />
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
                          alt={product.Name || "image"}
                          width={50}
                          height={50}
                          className="object-contain"
                        />
                      </div>
                    </a>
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

              {/* Error alert */}
              {isAlertOpen && (
                <Alert severity="error" className="mt-5" closable={false}>
                  Failed to add product to your cart
                </Alert>
              )}
            </div>
          </div>

          {/* Description Section */}
          <div className="mt-12.5 text-white">
            <h3 className="text-xl font-bold mb-4">Product Description</h3>
            {product ? (
              <p className="text-lg">{product.Description}</p>
            ) : (
              <Skeleton width={600} height={150} className="rounded-lg" />
            )}
          </div>

          {/* Global Error */}
          {isError && (
            <div className="mt-6 text-red-400">Error loading product data.</div>
          )}
        </div>
      </section>
    </main>
  );
}

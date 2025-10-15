"use client";
import { useProductDetail } from "@/hooks/product/useProductDetail";
import { Ban, CircleCheckBig } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "../UI/Button";
import Skeleton from "../UI/Skeleton";
import ConfirmModal from "../Alert/ConfirmModal";
import { useAddToCart } from "@/hooks/cart/useAddToCart";
import { Product } from "@/types/product";
import { useRouter } from "next/navigation";
import Alert from "../UI/Alert";
import { getMarketStyle } from "@/utils";

interface LinkBtn {
  color: string;
  icon: string;
}

const ShopDetails = ({ id }: { id: string }) => {
  const [quantity, setQuantity] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState("tabOne");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [linkBtn, setLinkBtn] = useState<LinkBtn>({ color: "", icon: "" });

  const router = useRouter();

  const { data, isLoading, isSuccess, isError, error } = useProductDetail(
    Number(id)
  );
  const addToCartMutate = useAddToCart();

  const product: Product | null = data?.Data ?? null;

  const handleAddToCart = () => {
    if (!product) return;
    addToCartMutate.mutate({ userId: 1, productId: product.ID });
  };

  useEffect(() => {
    if (addToCartMutate.isSuccess) {
      setIsModalOpen(true);
    }
  }, [addToCartMutate.isSuccess, router]);

  useEffect(() => {
    if (addToCartMutate.isError) {
      setIsAlertOpen(true);

      const timer = setTimeout(() => {
        setIsAlertOpen(false);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [addToCartMutate.isError]);

  useEffect(() => {
    if (isSuccess) {
      setLinkBtn(getMarketStyle(product.Market));
    }
  }, [product]);

  const onClose = () => setIsModalOpen(false);

  return (
    <>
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
                      alt={product.Name}
                      fill
                      sizes="600px"
                      className={`object-contain transition-opacity duration-300 rounded-md ${
                        loaded ? "opacity-100" : "opacity-0"
                      }`}
                      onLoad={() => setLoaded(true)}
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
                  <div>
                    <Skeleton
                      width={500}
                      height={24}
                      className="rounded-lg mb-2"
                    />
                    <Skeleton width={350} height={24} className="rounded-lg" />
                  </div>
                ) : product ? (
                  <h2 className="font-semibold text-white">
                    {product.Name_EN}
                  </h2>
                ) : (
                  <span className="text-red-400">Product not found</span>
                )}
              </div>

              {/* Stock status */}
              <div className="flex flex-wrap items-center gap-5.5 mb-4.5">
                {isLoading ? (
                  <Skeleton width={120} height={26} className="rounded-lg" />
                ) : product ? (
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
                ) : null}
              </div>

              {/* Price */}
              <h3 className="font-medium text-custom-1 mb-4.5">
                {isLoading ? (
                  <Skeleton width={200} height={45} className="rounded-lg" />
                ) : product ? (
                  <span className="text-xl sm:text-3xl xl:text-4xl tracking-wider text-blue">
                    <span className="text-sm xl:text-lg">$</span>
                    {product.Price.toLocaleString()}
                  </span>
                ) : null}
              </h3>

              {/* Description Summary */}
              {isLoading ? (
                <ul className="flex flex-col gap-2">
                  <Skeleton width={300} height={25} className="rounded-lg" />
                  <Skeleton width={280} height={25} className="rounded-lg" />
                </ul>
              ) : (
                <div className="space-y-4 mb-6">
                  <div>
                    <span className="text-gray-400">Brand:</span>
                    <span className="text-white ml-2">{product.Brand}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Condition:</span>
                    <span
                      className={`${
                        product.Condition.toLowerCase() === "new"
                          ? "text-green-400"
                          : "text-orange-400"
                      } ml-2`}
                    >
                      {product.Condition.toUpperCase()}
                    </span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-20 flex flex-wrap items-center gap-4.5">
                {isLoading ? (
                  <>
                    <Skeleton
                      width={130}
                      height={40}
                      className="rounded-full"
                    />
                    <Skeleton width={170} height={54} className="rounded-lg" />
                    <Skeleton width={70} height={54} className="rounded-lg" />
                  </>
                ) : (
                  product && (
                    <>
                      <button
                        disabled={!product.Stock}
                        className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-6 py-3 rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-all pixel-button font-medium flex items-center justify-center space-x-1"
                        onClick={handleAddToCart}
                      >
                        ADD TO CART
                      </button>
                      <a
                        href={product.Link}
                        target="_blank"
                        className={`${linkBtn.color} hover-lift press focus-glow ring-0 text-black rounded text-sm font-medium transition-colors flex items-center space-x-1 pixel-button`}
                      >
                        {/* <Link href={item.Url_Shop}> */}
                        <div
                          className={`${linkBtn.color} text-white rounded pixel-badge shadow-lg flex items-center justify-center w-20 h-14`}
                        >
                          <Image
                            src={linkBtn.icon}
                            alt={product.Name}
                            width={50}
                            height={50}
                            className="object-contain"
                          />
                        </div>
                        {/* </Link> */}
                      </a>
                      <button className="hover-lift press focus-glow ring-0 border border-gray-600 text-white px-6 py-3 rounded-lg hover:border-gray-500 transition-all pixel-button font-medium">
                        ADD TO WISHLIST
                      </button>
                    </>
                  )
                )}
              </div>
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
            {isLoading ? (
              <Skeleton width={600} height={150} className="rounded-lg" />
            ) : product ? (
              <p className="text-lg">{product.Description}</p>
            ) : (
              <p className="text-red-400">No description available.</p>
            )}
          </div>

          {/* Global error message */}
          {isError && (
            <div className="mt-6 text-red-400">
              Error loading product: {error?.message ?? "Unknown error"}
            </div>
          )}
        </div>
      </section>

      <ConfirmModal
        isOpen={isModalOpen}
        onClose={onClose}
        status="success"
        message="Product has been added to your cart!"
      />
    </>
  );
};

export default ShopDetails;

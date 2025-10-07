"use client";
import { useProductDetail } from "@/hooks/product/useProductDetail";
import { Ban, CircleCheckBig, Heart, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Newsletter from "../Common/Newsletter";
import Button from "../UI/Button";
import IconButton from "../UI/IconButton";
import QuantitySelector from "../UI/QuanitySelector";
import Skeleton from "../UI/Skeleton";
import RecentlyViewdItems from "./RecentlyViewd";

const ShopDetails = ({ id }: { id: string }) => {
  const [quantity, setQuantity] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState("tabOne");
  const { data, isLoading, isSuccess } = useProductDetail(Number(id));
  console.log("data", data);

  const tabs = [
    {
      id: "tabOne",
      title: "Description",
    },
    {
      id: "tabTwo",
      title: "Additional Information",
    },
    {
      id: "tabThree",
      title: "Reviews",
    },
  ];

  return (
    <>
      <>
        <section className="overflow-hidden relative p-24 lg:pt-10 xl:pt-14">
          <div className=" mx-auto px-4 sm:px-8 xl:px-0">
            <div className="flex flex-col lg:flex-row gap-7.5 xl:gap-17.5">
              <div className="lg:max-w-[600px] w-full">
                <div className="relative w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[600px] rounded-lg shadow-1 bg-gray-2 flex items-center justify-center">
                  {!loaded && (
                    <Skeleton
                      width={600}
                      height={600}
                      className="absolute inset-0 w-full h-full rounded-sm"
                    />
                  )}
                  <Image
                    src={data?.Data?.ImageUrl || "/image"}
                    alt={data?.Data?.Name}
                    fill
                    sizes="600px"
                    className={`object-contain transition-opacity duration-300 rounded-md ${
                      loaded ? "opacity-100" : "opacity-0"
                    }`}
                    onLoad={() => setLoaded(true)}
                  />
                </div>
              </div>
              <div className="max-w-[700px] w-full">
                <div className="flex items-center justify-between mb-3">
                  {isLoading ? (
                    <div>
                      <Skeleton
                        width={700}
                        height={24}
                        className="rounded-lg"
                      />
                      <Skeleton
                        width={700}
                        height={24}
                        className="rounded-lg mt-2"
                      />
                    </div>
                  ) : (
                    <h2 className="font-semibold  text-white">
                      {data?.Data?.Name}
                    </h2>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-5.5 mb-4.5">
                  {isLoading ? (
                    <Skeleton width={100} height={26} className="rounded-lg" />
                  ) : data?.Data?.Stock ? (
                    <div className="flex items-center gap-1.5">
                      <CircleCheckBig className="text-green" />

                      <span className="text-green"> In Stock </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <Ban className="text-red" />

                      <span className="text-red"> Out of Stock </span>
                    </div>
                  )}
                </div>

                <h3 className="font-medium text-custom-1 mb-4.5">
                  {isLoading ? (
                    <Skeleton width={200} height={45} className="rounded-lg" />
                  ) : (
                    <>
                      <span className="text-xl sm:text-3xl xl:text-4xl tracking-wider text-blue">
                        <span className="text-sm xl:text-lg">¥</span>
                        {data?.Data?.Price.toLocaleString()}
                      </span>
                    </>
                  )}
                </h3>

                {isLoading ? (
                  <ul className="flex flex-col gap-2">
                    <Skeleton width={300} height={25} className="rounded-lg" />

                    <Skeleton width={300} height={25} className="rounded-lg" />
                  </ul>
                ) : (
                  <ul className="flex flex-col gap-2">
                    <li className="flex items-center gap-2.5">
                      <CircleCheckBig size={20} className="text-blue" />
                      Free delivery available
                    </li>

                    <li className="flex items-center gap-2.5">
                      <CircleCheckBig size={20} className="text-blue" />
                      Sales 30% Off Use Code: PROMO30
                    </li>
                  </ul>
                )}

                <div className="mt-20">
                  {isLoading ? (
                    <div className="flex flex-wrap items-center gap-4.5">
                      <Skeleton
                        width={130}
                        height={40}
                        className="rounded-full"
                      />
                      <Skeleton
                        width={170}
                        height={54}
                        className="rounded-lg"
                      />
                      <Skeleton width={70} height={54} className="rounded-lg" />
                      <Skeleton
                        width={50}
                        height={50}
                        className="rounded-full"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-4.5">
                      <Button
                        size="lg"
                        variant="outlined"
                        disabled={!data?.Data?.Stock}
                        className="!font-semibold hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 !text-black px-6 py-3 rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-all pixel-button flex items-center justify-center space-x-1"
                      >
                        ADD TO CARD
                      </Button>
                      <Button
                        size="lg"
                        variant="outlined"
                        disabled={!data?.Data?.Stock}
                        className="bg-yellow-500 m-0 !text-black"
                      >
                        <span className="text-md">🔗</span>
                        EBAY
                      </Button>
                      <Button
                        size="lg"
                        variant="outlined"
                        disabled={!data?.Data?.Stock}
                        className="boder-1 text-white hover:bg-transparent"
                      >
                        ADD TO WISHLIST
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div>
            <div
              className={`mt-12.5 ${
                activeTab === "tabOne" ? "" : "hidden"
              } text-white`}
            >
              <h3 className="text-xl font-bold text-white mb-4">
                Product Description
              </h3>
              <p className="text-xl">{data?.Data?.Description}</p>
            </div>
          </div>
        </section>
      </>
    </>
  );
};

export default ShopDetails;

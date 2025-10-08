"use client";
import React, { useEffect, useState } from "react";
import Breadcrumb from "../Common/Breadcrumb";
import Image from "next/image";
import Newsletter from "../Common/Newsletter";
import RecentlyViewdItems from "./RecentlyViewd";
import { usePreviewSlider } from "@/app/context/PreviewSliderContext";
import { AppDispatch } from "@/redux/store";
import { useDispatch } from "react-redux";
import { Ban, CircleCheckBig, Heart, ShoppingCart } from "lucide-react";
import Button from "../UI/Button";
import IconButton from "../UI/IconButton";
import QuantitySelector from "../UI/QuanitySelector";
import { useProductDetail } from "@/hooks/product/useProductDetail";
import Skeleton from "../UI/Skeleton";

const ShopDetails = ({ id }: { id: string }) => {
  const [activeColor, setActiveColor] = useState("blue");
  const { openPreviewModal } = usePreviewSlider();
  const [previewImg, setPreviewImg] = useState(0);

  const [storage, setStorage] = useState("gb128");
  const [type, setType] = useState("active");
  const [sim, setSim] = useState("dual");
  const [quantity, setQuantity] = useState(1);
  const [loaded, setLoaded] = useState(false);

  const [activeTab, setActiveTab] = useState("tabOne");

  const dispatch = useDispatch<AppDispatch>();

  const { data, isLoading, isSuccess } = useProductDetail(Number(id));

  const storages = [
    {
      id: "gb128",
      title: "128 GB",
    },
    {
      id: "gb256",
      title: "256 GB",
    },
    {
      id: "gb512",
      title: "521 GB",
    },
  ];

  const types = [
    {
      id: "active",
      title: "Active",
    },

    {
      id: "inactive",
      title: "Inactive",
    },
  ];

  const sims = [
    {
      id: "dual",
      title: "Dual",
    },

    {
      id: "e-sim",
      title: "E Sim",
    },
  ];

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

  const colors = ["red", "blue", "orange", "pink", "purple"];

  // pass the product here when you get the real data.
  // const handlePreviewSlider = () => {
  //   openPreviewModal();
  // };

  // console.log(product);

  return (
    <>
      <section className="overflow-hidden relative pb-20 pt-5 lg:pt-10 xl:pt-14">
        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex flex-col lg:flex-row gap-7.5 xl:gap-17.5">
            <div className="lg:max-w-[500px] w-full">
              <div className="lg:min-h-[500px] rounded-lg shadow-1 bg-gray-2 relative flex items-center justify-center">
                {/* Skeleton while image loads */}
                {!loaded && (
                  <Skeleton
                    width={500}
                    height={500}
                    className="absolute inset-0 w-full h-full rounded-sm"
                  />
                )}
                <Image
                  src={data?.Data?.ImageUrl || "/image"}
                  alt={data?.Data?.Name}
                  fill
                  sizes="500px"
                  className={`object-contain transition-opacity duration-300 ${
                    loaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setLoaded(true)}
                />
              </div>
            </div>

            {/* <!-- product content --> */}
            <div className="max-w-[700px] w-full">
              <div className="flex items-center justify-between mb-3">
                {isLoading ? (
                  <div>
                    <Skeleton width={700} height={24} className="rounded-lg" />
                    <Skeleton
                      width={700}
                      height={24}
                      className="rounded-lg mt-2"
                    />
                  </div>
                ) : (
                  <h2 className="font-semibold text-white">
                    {data?.Data?.Name}
                  </h2>
                )}
                {/* 
                  <div className="inline-flex font-medium text-custom-sm text-white bg-blue rounded py-0.5 px-2.5">
                    30% OFF
                  </div> */}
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
                    {/* <span className="line-through">
                  {" "}
                  ${product.discountedPrice}{" "}
                </span> */}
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
                    <Skeleton width={170} height={54} className="rounded-lg" />
                    <Skeleton width={70} height={54} className="rounded-lg" />
                    <Skeleton width={50} height={50} className="rounded-full" />
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-4.5">
                    <QuantitySelector
                      quantity={quantity}
                      onIncrease={() => setQuantity((q) => q + 1)}
                      onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                    />

                    <Button
                      size="lg"
                      variant="outlined"
                      disabled={!data?.Data?.Stock}
                    >
                      Purchase now
                    </Button>

                    <Button
                      size="lg"
                      color="primary"
                      disabled={!data?.Data?.Stock}
                    >
                      <ShoppingCart />
                    </Button>

                    <IconButton size="lg" color="danger">
                      <Heart />
                    </IconButton>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopDetails;

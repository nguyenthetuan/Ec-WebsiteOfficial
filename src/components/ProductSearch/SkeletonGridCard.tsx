"use client";
import React from "react";
import Skeleton from "../UI/Skeleton";

const SkeletonGridCard = () => {
  return (
    // <div className="shadow-1 bg-white flex flex-col h-full">
    //   {/* Image Placeholder */}
    //   <div className="relative overflow-hidden flex items-center justify-center h-[250px] mb-4">
    //     <Skeleton width="100%" height={250} className="rounded-sm" />
    //   </div>

    //   {/* Title Placeholder */}
    //   <div className="px-3 flex-grow">
    //     <Skeleton width="90%" height={20} className="mb-2 rounded-sm" />
    //     <Skeleton width="70%" height={20} className="mb-2 rounded-sm" />
    //   </div>

    //   {/* Price Placeholder */}
    //   <div className="px-3 py-2 mt-auto">
    //     <Skeleton width="40%" height={24} className="rounded-sm" />
    //   </div>
    // </div>
    <div className="rounded-2xl transition-all bg-black/30 border border-white/10 backdrop-blur-sm hover-lift focus-glow ring-0  overflow-hidden cursor-pointer hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-400/20 group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Skeleton
          width={"100%"}
          height={250}
          className="absolute inset-0 w-full h-full rounded-sm"
        />

        <Skeleton width={24} height={24} />

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-4">
        <h3 className="font-medium text-white mb-2 text-sm leading-tight pixel-font line-clamp-2">
          <Skeleton width={"100%"} height={24} rounded />
        </h3>
        <div className="mb-3">
          <Skeleton width={60} height={24} rounded />
        </div>
        <div className="flex space-x-2">
          <Skeleton width={"100%"} height={40} rounded />
          <Skeleton width={40} height={40} rounded />
        </div>
      </div>
    </div>
  );
};

export default SkeletonGridCard;

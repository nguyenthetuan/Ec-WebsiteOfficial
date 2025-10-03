"use client";
import React from "react";
import Skeleton from "../UI/Skeleton";

const SkeletonGridCard = () => {
  return (
    <div className="shadow-1 bg-white border border-transparent flex flex-col h-full">
      {/* Image Placeholder */}
      <div className="relative overflow-hidden flex items-center justify-center h-[250px] mb-4">
        <Skeleton width="100%" height={250} className="rounded-sm" />
      </div>

      {/* Title Placeholder */}
      <div className="px-3 flex-grow">
        <Skeleton width="90%" height={20} className="mb-2 rounded-sm" />
        <Skeleton width="70%" height={20} className="mb-2 rounded-sm" />
      </div>

      {/* Price Placeholder */}
      <div className="px-3 py-2 mt-auto">
        <Skeleton width="40%" height={24} className="rounded-sm" />
      </div>
    </div>
  );
};

export default SkeletonGridCard;

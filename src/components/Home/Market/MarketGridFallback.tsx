"use client";

import Skeleton from "@/components/UI/Skeleton";

export default function MarketGridFallback() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-6 gap-4 pb-4 md:pb-0">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="bg-white/5 border border-white/10 rounded-xl p-3 shadow-lg"
        >
          {/* Image placeholder */}
          <Skeleton width="100%" height="180px" rounded className="mb-3" />

          {/* Title lines */}
          <Skeleton width="80%" height="14px" className="mb-2 rounded-sm" />
          <Skeleton width="60%" height="14px" className="mb-3 rounded-sm" />

          {/* Price */}
          <Skeleton width="40%" height="16px" className="mb-3 rounded-sm" />

          {/* Button */}
          <Skeleton width="100%" height="38px" rounded />
        </div>
      ))}
    </div>
  );
}

"use client";

import RatingStar from "@/components/Common/RatingStar";
import Loading from "@/components/UI/Loading";
import UIPagination from "@/components/UI/UIPagination";
import axios from "axios";
import { User } from "lucide-react";
import { useState } from "react";
import useSWR from "swr";

const fetcher = (url) => axios.get(url).then((res) => res.data.data);

export default function ProductReviews({ productId }: { productId: number }) {
  const [pageSize, setPageSize] = useState(5);
  const [pageIndex, setPageIndex] = useState(1);

  const { data, isLoading } = useSWR(
    `/api/product/get-review?id=${productId}&pageSize=${pageSize}&pageIndex=${pageIndex}`,
    fetcher
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <Loading />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-2 border-cyan-400/20 rounded-2xl p-6 sm:p-8 flex justify-center py-12 backdrop-blur-sm">
        <p className="text-white/70">Unable to load reviews.</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-2 border-cyan-400/20 rounded-2xl p-6 sm:p-8 space-y-6 backdrop-blur-sm">
      {data?.reviews?.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-xl">No review for this product.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white/5 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                {data?.totalRating}
              </div>
              <p className="text-sm text-white/60">
                Based on {data?.totalRow} reviews
              </p>
            </div>
            <div className="flex justify-center">
              <RatingStar rating={data?.totalRating} readOnly />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {data?.reviews?.map((review, i) => (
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
                        {new Date(review.CreatedDate).toLocaleDateString()}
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

            <UIPagination
              total={data?.totalRow}
              currentPage={pageIndex}
              pageSize={pageSize}
            />
          </div>
        </div>
      )}
    </div>
  );
}

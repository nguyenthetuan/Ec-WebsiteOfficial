"use client";

import Skeleton from "../UI/Skeleton";

export default function ProductDetailSkeleton() {
  return (
    <main>
      <section className="overflow-hidden relative px-4 sm:px-6 lg:px-12 xl:px-24 py-10">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 p-4 sm:p-6 rounded-xl">
              <Skeleton
                width="100%"
                height="100%"
                className="aspect-square rounded-lg"
              />
            </div>

            <div className="bg-white/5 border border-white/10 p-4 sm:p-6 rounded-xl flex flex-col justify-between">
              <div>
                <Skeleton width="80%" height={32} className="mb-4 rounded-md" />

                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <Skeleton width={120} height={24} rounded />
                </div>

                <Skeleton width={160} height={40} className="mb-6 rounded-md" />

                <div className="space-y-3 mb-8">
                  <Skeleton width="40%" height={20} rounded />
                  <Skeleton width="50%" height={20} rounded />
                </div>
              </div>

              <div className="mt-6 mx-auto md:mx-0 flex flex-col flex-wrap items-center gap-4 w-full max-w-xs">
                <Skeleton width="100%" height={48} rounded />
                <Skeleton width="100%" height={48} rounded />
                <Skeleton width="100%" height={48} rounded />
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-xl text-white">
            <Skeleton width="40%" height={28} className="mb-4 rounded-md" />
            <Skeleton width="100%" height={18} className="mb-2 rounded-md" />
            <Skeleton width="100%" height={18} className="mb-2 rounded-md" />
            <Skeleton width="90%" height={18} className="rounded-md" />
          </div>

          <div className="my-12 flex items-center justify-center">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
            <div className="mx-4 text-cyan-400/60 text-2xl">✦</div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
          </div>

          <div className="text-center mb-6">
            <div className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-cyan-500/10 border-2 border-cyan-400/30 rounded-2xl">
              <Skeleton
                width={200}
                height={28}
                className="mx-auto rounded-md"
              />
              <Skeleton
                width={150}
                height={18}
                className="mx-auto mt-3 rounded-md"
              />
            </div>
          </div>

          <div className="space-y-4">
            <Skeleton width="100%" height={80} rounded />
            <Skeleton width="100%" height={80} rounded />
            <Skeleton width="100%" height={80} rounded />
          </div>
        </div>
      </section>
    </main>
  );
}

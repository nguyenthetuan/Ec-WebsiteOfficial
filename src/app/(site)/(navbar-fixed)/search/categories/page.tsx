"use client";

import { useCallback, Suspense } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import axios from "axios";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";
import Loading from "@/components/UI/Loading";

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

function SearchCategoriesContent() {
  const router = useRouter();
  const authUserId = useSelector((state: RootState) => state.auth?.userId);

  const resolvedUserId =
    typeof window === "undefined"
      ? Number(authUserId ?? NaN)
      : Number(authUserId ?? localStorage.getItem("userId") ?? NaN);

  const { data, error, isLoading } = useSWR(
    "/api/category?pageSize=10&pageIndex=1",
    fetcher
  );

  const toCategory = useCallback(
    async (cat: { ID: string | number }) => {
      router.push(`/search?categoryId=${cat.ID}`);

      if (!resolvedUserId || Number.isNaN(resolvedUserId)) return;

      const formData = new FormData();
      formData.append("UserId", String(resolvedUserId));
      formData.append("SearchType", "category");
      formData.append("SearchTerm", String(cat.ID));

      try {
        await axios.post("/api/account/history/create", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } catch (err) {
        console.error("[SearchCategories] history create failed:", err);
      }
    },
    [resolvedUserId, router]
  );

  const categories = data?.Data || [];

  if (isLoading)
    return (
      <div className="flex items-center justify-center w-full h-[40vh]">
        <Loading />
      </div>
    );

  if (error)
    return (
      <div className="text-center text-white/70 py-20">
        <p>Failed to load categories. Please try again later.</p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-3xl font-bold text-white mb-8 pixel-font text-center">
        🛍️ Browse Categories
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((cat: any) => (
          <button
            key={cat.ID}
            onClick={() => toCategory(cat)}
            className="hover-lift press focus-glow ring-0 bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl hover:border-cyan-400/40 transition-all transform hover:-translate-y-1 group text-center"
          >
            <h3 className="font-bold text-white pixel-font">
              {cat.Name_EN.replace(/\b\w/g, (char: string) => char.toUpperCase())}
            </h3>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SearchCategories() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center w-full h-[40vh]">
        <Loading />
      </div>
    }>
      <SearchCategoriesContent />
    </Suspense>
  );
}
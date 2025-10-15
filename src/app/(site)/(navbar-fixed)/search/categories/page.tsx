"use client";

import Loading from "@/components/UI/Loading";
import { useCategory } from "@/hooks/category/useCategory";
import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";

const oldData = [
  { icon: "👘", name: "Fashion" },
  { icon: "📱", name: "Electronics" },
  { icon: "🎮", name: "Toys & Games" },
  { icon: "🎭", name: "Anime & Manga" },
  { icon: "🏠", name: "Home & Kitchen" },
  { icon: "💄", name: "Beauty" },
  { icon: "⚽", name: "Sports & Outdoors" },
  { icon: "🚗", name: "Automotive" },
  { icon: "📝", name: "Office Supplies" },
  { icon: "🍜", name: "Food & Beverages" },
];
const SearchCategories = () => {
  const [categories, setCategories] = useState([]);
  const router = useRouter();

  const { data, isLoading, isSuccess } = useCategory({
    pageSize: 10,
    pageIndex: 1,
  });

  useEffect(() => {
    if (isSuccess) setCategories(data?.Data);
  }, [data, isSuccess]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-3xl font-bold text-white mb-8 pixel-font text-center">
        🛍️ Browse Categories
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {isLoading ? (
          <div className="flex items-center justify-center w-full">
            <Loading />
          </div>
        ) : (
          categories?.map((cat) => (
            <button
              key={cat.ID}
              onClick={() => router.push(`/search?categoryId=${cat.ID}`)}
              className="hover-lift press focus-glow ring-0 bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl hover:border-cyan-400/40 transition-all transform hover:-translate-y-1 group text-center"
            >
              {/* <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div> */}
              <h3 className="font-bold text-white pixel-font">
                {cat.Name_EN.replace(/\b\w/g, (char) => char.toUpperCase())}
              </h3>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default SearchCategories;

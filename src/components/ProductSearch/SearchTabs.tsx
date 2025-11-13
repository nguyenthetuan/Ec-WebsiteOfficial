"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
const tabs = [
  { href: "/search", label: "📝 Word" },
  { href: "/search/photo", label: "📸 Photo", badge: "Beta" },
  { href: "/search/categories", label: "📂 Categories" },
  { href: "/search/url", label: "🔗 URL" },
];

const SearchTabs = () => {
  const searchParams = useSearchParams();
  const [nameSearch, setNameSearch] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const searchType = searchParams.get("searchType") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const isActive = (href: string) => {
    if (categoryId) {
      return (
        href.endsWith("/categories") || href.includes("/search/categories")
      );
    }
    if (searchType) {
      return href.endsWith(`/${searchType}`);
    }
    return pathname === href;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push(`/search?nameSearch=${nameSearch}`);
  };

  return (
    <div className="relative z-10 bg-black/40 backdrop-blur-sm border-b border-cyan-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="hover-lift press focus-glow ring-0 mb-4 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-arrow-left w-5 h-5"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          <span className="font-medium">Back</span>
        </button>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-6">
          {tabs.map(({ href, label, badge }) => (
            <button
              key={href}
              onClick={() => router.push(href)}
              className={`hover-lift press focus-glow ring-0 px-6 py-3 rounded-xl font-medium transition-all pixel-button transform hover:scale-105 ${
                isActive(href)
                  ? "bg-white text-gray-900 border-2 border-cyan-200 shadow-xl"
                  : "bg-white/10 text-white/80 hover:bg-white/20 border border-white/20"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <span>{label}</span>
                {badge && (
                  <span className="rounded-full bg-yellow-400/20 px-2 py-0.5 text-xs font-semibold text-yellow-200">
                    {badge}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
        {!pathname.includes("url") && (
          <form
            onSubmit={(e) => {
              handleSubmit(e);
            }}
            className="flex items-center space-x-4"
          >
            <select className="hover-lift press focus-glow ring-0 px-4 py-3 bg-black/60 text-white rounded-lg font-medium border border-white/20">
              <option value="ALL">ALL ▼</option>
              <option value="ELECTRONICS">📱 Electronics</option>
              <option value="CAMERAS">📷 Cameras</option>
              <option value="GAMING">🎮 Gaming</option>
            </select>

            <div className="flex-1 relative">
              <input
                type="text"
                value={nameSearch}
                onChange={(e) => setNameSearch(e.target.value)}
                placeholder='Enter keywords like "Pokemon cards", "Sony camera", "Uniqlo shirt"...'
                className="hover-lift focus-glow ring-0 w-full px-6 py-3 bg-black/60 border border-white/20 rounded-lg text-white placeholder-white/40 text-lg transition-all duration-200 hover:border-cyan-400/40 hover:shadow-md"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
            </div>

            <button
              type="submit"
              className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black px-8 py-3 rounded-lg font-bold transition-all duration-200 hover:scale-105 hover:shadow-xl pixel-button flex items-center justify-center space-x-2 relative overflow-hidden group"
            >
              <span>🔍</span>
              <span>SEARCH</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SearchTabs;

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";

const MainSearchInput = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (searchTerm !== "") router.push(`/search?nameSearch=${searchTerm}`);
    const formData = new FormData();
    formData.append("UserId", "1");
    formData.append("SearchType", "word");
    formData.append("SearchTerm", searchTerm);
    try {
      const res = await axios.post("/api/account/history/create", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    } catch (error) {}
  };

  return (
    <div className="text-center mt-10">
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-white mb-4 pixel-font">
        Buy Japanese Products
        <br />
        <span className="neo-gradient">Instantly</span>
      </h1>
      <div className="mt-2 mb-4">
        <span className="text-white/60 text-sm font-medium">
          🎌 50,000+ orders shipped worldwide • Trusted by collectors &amp;
          businesses
        </span>
      </div>

      <h2 className="mt-4 text-lg md:text-xl text-white/80 max-w-3xl mx-auto lg:mx-0 leading-relaxed">
        Search by word, photo, or URL. From Japan to the world — ship in
        minutes.
      </h2>

      {/* Tabs */}
      <div
        className="mt-6 md:inline-flex grid grid-cols-2 rounded-2xl bg-white/5 border border-white/10 p-1"
        role="tablist"
        aria-label="Search modes"
      >
        {/* Word tab */}
        <button
          role="tab"
          aria-selected="true"
          tabIndex={0}
          className="px-4 py-2 rounded-xl text-sm md:text-base font-medium transition-all hover-lift press focus-glow ring-0 flex items-center space-x-2 bg-cyan-500 text-black shadow-lg"
          data-active="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-search w-4 h-4"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <span>Word</span>
        </button>

        {/* Photo tab */}
        <button
          role="tab"
          aria-selected="false"
          tabIndex={-1}
          className="px-4 py-2 rounded-xl text-sm md:text-base font-medium transition-all hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white/80 hover:bg-white/10"
          data-active="false"
          onClick={() => router.push("/search/photo")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-camera w-4 h-4"
          >
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
            <circle cx="12" cy="13" r="3"></circle>
          </svg>
          <span>Photo</span>
        </button>

        {/* Categories tab */}
        <button
          role="tab"
          aria-selected="false"
          tabIndex={-1}
          className="px-4 py-2 rounded-xl text-sm md:text-base font-medium transition-all hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white/80 hover:bg-white/10"
          data-active="false"
          onClick={() => router.push("/search/categories")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-folder w-4 h-4"
          >
            <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"></path>
          </svg>
          <span>Categories</span>
        </button>

        {/* URL tab */}
        <button
          role="tab"
          aria-selected="false"
          tabIndex={-1}
          className="px-4 py-2 rounded-xl text-sm md:text-base font-medium transition-all hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white/80 hover:bg-white/10"
          data-active="false"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-link w-4 h-4"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
          </svg>
          <span>URL</span>
        </button>
      </div>

      {/* Search bar */}
      <form
        className="mt-6 flex gap-2 max-w-3xl mx-auto"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder='Enter keywords (e.g. "Pokemon cards", "Sony camera")'
          className="flex-1 h-14 rounded-2xl bg-black/30 border border-white/10 px-5 text-white placeholder-white/50 focus:ring-2 focus:ring-cyan-400 focus:border-transparent outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Search input"
        />
        <button
          type="submit"
          className="h-14 px-6 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-all hover-lift press focus-glow ring-0 flex items-center space-x-2"
          data-evt="hero_cta_click"
          data-props='{"mode":"word"}'
          aria-label="Start search"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-search w-5 h-5"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <span className="hidden md:block">Search Now</span>
        </button>
      </form>

      {/* Quick category buttons */}
      <div className="mt-6 flex gap-3 overflow-x-auto justify-center mx-auto px-4 lg:px-0 scrollbar-hide">
        {[
          "👘 Fashion",
          "📱 Electronics",
          "🎮 Gaming",
          "🎭 Anime",
          "🏠 Home",
          "💄 Beauty",
          "⚽ Sports",
          "🍜 Food",
        ].map((cat) => (
          <button
            key={cat}
            className="hover-lift press focus-glow ring-0 rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium border border-white/15 text-white/85 bg-white/5 hover:text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-500 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-400/25 transition-all duration-300 whitespace-nowrap"
            tabIndex={0}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-6 text-white/60 text-sm">
        💡 Tip: Drop an image to find similar items instantly
      </p>
    </div>
  );
};

export default MainSearchInput;

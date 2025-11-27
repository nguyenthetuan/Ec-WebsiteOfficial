"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import { Camera, Folder, Link, Search } from "lucide-react";
import Categories from "../Categories";

const MainSearchInput = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (searchTerm !== "") router.push(`/search?nameSearch=${searchTerm}`);
    const formData = new FormData();
    formData.append("UserId", localStorage.getItem("userId") || "");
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
      <div className="flex flex-col items-center">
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
      </div>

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
          <Search className="w-4 h-4" />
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
          <Camera className="w-4 h-4" />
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
          <Folder className="w-4 h-4" />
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
          <Link className="w-4 h-4" />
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
          <Search className="w-5 h-5" />
          <span className="hidden md:block">Search Now</span>
        </button>
      </form>

      {/* Quick category buttons */}
      {/* <Categories /> */}

      <p className="mt-6 text-white/60 text-sm">
        💡 Tip: Drop an image to find similar items instantly
      </p>
    </div>
  );
};

export default MainSearchInput;

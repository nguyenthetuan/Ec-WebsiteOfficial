"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

const SearchURL = () => {
  const [searchType] = useState("url");
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const fetch = async () => {
    const formData = new FormData();
    formData.append("SearchType", searchType);
    formData.append("SearchTerm", searchQuery);
    try {
      await axios.post("/api/account/history/create", formData);
    } catch (err) {
      console.error("Failed to create search history:", err);
    }
    router.push(
      `/search?nameSearch=${encodeURIComponent(
        searchQuery
      )}&searchType=${searchType}`
    );
  };
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-white mb-8 text-center pixel-font">
        Paste the product link you want
      </h1>
      <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="url"
            placeholder="https://www.example.co.jp/item12345"
            className="hover-lift focus-glow ring-0 flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-lg text-white placeholder-white/40"
            value={searchQuery}
            onChange={(e) => {
              const value = e.target.value;
              setSearchQuery(value);
            }}
          />
          <button
            onClick={() => fetch()}
            className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 disabled:from-gray-500 disabled:to-gray-600 text-black px-8 py-4 rounded-xl font-bold transition-all pixel-button flex items-center justify-center space-x-2"
          >
            <span>Fetch</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchURL;

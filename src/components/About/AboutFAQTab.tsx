"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import useSWR from "swr";
import axios from "axios";
import { FAQ } from "@/types/faq";

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

export default function AboutFAQTab() {
  const [selected, setSelected] = useState("All Questions");
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [categories, setCategories] = useState([]);

  const { data, isLoading } = useSWR<FAQ[]>(
    "/api/faq?pageIndex=1&pageSize=100",
    fetcher
  );

  useEffect(() => {
    if (data && Array.isArray(data?.Data)) {
      setFaqs(
        data?.Data.map((f) => ({
          ...f,
          q: f.Title,
          a: f.Body,
          category: f.Tags || "General",
        }))
      );

      const uniqueTags = [
        "All Questions",
        ...new Set(data?.Data.map((f) => (f.Tags ? f.Tags.trim() : "General"))),
      ];

      setCategories(uniqueTags.map((t) => ({ name: t })));
    }
  }, [data]);

  const normalize = (text: string) =>
    text.normalize("NFKD").toLowerCase().replace(/\s+/g, " ").trim();

  const filteredFaqs = useMemo(() => {
    let filtered =
      selected === "All Questions"
        ? faqs
        : faqs.filter((f) => f.category === selected);

    if (query.trim()) {
      const lower = normalize(query);
      filtered = filtered.filter((f) => {
        const qText = normalize(f.q);
        const aText = normalize(f.a);
        return qText.includes(lower) || aText.includes(lower);
      });
    }

    return filtered;
  }, [selected, query, faqs]);

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-cyan-400 pixel-font mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-white/80">
          Find answers to common questions about PAKKU
        </p>
      </div>

      <div className="relative max-w-md mx-auto mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions..."
          className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus-glow ring-0"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat) => {
          const count =
            cat.name === "All Questions"
              ? faqs.length
              : faqs.filter((f) => f.category === cat.name).length;
          const isActive = selected === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => setSelected(cat.name)}
              className={`hover-lift press focus-glow ring-0 px-4 py-2 rounded-lg font-medium transition-all pixel-button flex items-center space-x-2 ${
                isActive
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "bg-white/10 text-white/80 hover:bg-white/20 border border-white/20"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
              {cat.name !== "All Questions" && (
                <span className="text-xs opacity-75">({count})</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <p className="text-center text-white/60 italic py-8">Loading...</p>
        ) : filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.ID}
                className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:bg-white/10 transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors focus-glow ring-0"
                >
                  <h3 className="text-lg font-semibold text-white pixel-font pr-4">
                    {faq.q}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-cyan-400 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 py-4 text-white/80 text-sm border-t border-white/10">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <p className="text-center text-white/60 italic py-8">
            No results found for “{query}”
          </p>
        )}
      </div>

      <div className="text-center mt-8 pt-6 border-t border-white/10">
        <p className="text-white/60 mb-4">Still have questions?</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-6 py-3 rounded-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-all pixel-button">
            Contact Support
          </button>
          <button className="hover-lift press focus-glow ring-0 bg-white/10 text-white px-6 py-3 rounded-lg font-bold hover:bg-white/20 transition-all pixel-button">
            Start Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

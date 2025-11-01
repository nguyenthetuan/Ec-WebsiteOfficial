"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import useSWR from "swr";
import axios from "axios";
import Loading from "../UI/Loading";
import { FAQ } from "@/types/faq";

const fetcher = (url) => axios.get(url).then((res) => res.data);

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<FAQ[]>([]);

  const router = useRouter();

  const { data, isLoading } = useSWR(
    "/api/faq?pageIndex=1&pageSize=100",
    fetcher
  );

  useEffect(() => {
    setFaqs(
      data?.Data.sort((a, b) => a.CreatedDate.localeCompare(b.CreatedDate)) ||
        []
    );
  }, [data]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => router.push("/")}
        className="hover-lift press focus-glow ring-0 mb-8 flex items-center space-x-2 transition-colors text-white/80 hover:text-cyan-400"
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
          className="lucide lucide-arrow-left w-5 h-5"
        >
          <path d="m12 19-7-7 7-7"></path>
          <path d="M19 12H5"></path>
        </svg>
        <span className="font-medium">Back to Home</span>
      </button>

      <div className="backdrop-blur-sm rounded-2xl p-8 bg-black/30 border border-white/10">
        <h1 className="text-4xl font-bold mb-8 pixel-font text-center text-white">
          Frequently Asked Questions
        </h1>

        <div className="space-y-4">
          {isLoading ? (
            <div className="flex justify-center py-10">
              <Loading />
            </div>
          ) : faqs.length === 0 ? (
            <p className="text-center text-white/80">No FAQs available.</p>
          ) : (
            faqs.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className="rounded-lg overflow-hidden bg-white/5 border border-white/10"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between transition-colors focus-glow ring-0 hover:bg-white/10"
                  >
                    <h3 className="text-lg font-semibold pixel-font text-white">
                      {item.Title}
                    </h3>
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
                      className={`lucide w-5 h-5 text-cyan-400 ${
                        isOpen ? "lucide-chevron-up" : "lucide-chevron-down"
                      }`}
                    >
                      <path
                        d={isOpen ? "m18 15-6-6-6 6" : "m6 9 6 6 6-6"}
                      ></path>
                    </svg>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 border-t border-white/10">
                      <p className="leading-relaxed pt-4 text-white/80">
                        {item.Body}
                      </p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="mt-12 text-center">
          <Link href="/about">
            <button className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-8 py-4 rounded-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-all pixel-button mr-4">
              About PAKKU
            </button>
          </Link>
          <Link href="/">
            <button className="hover-lift press focus-glow ring-0 bg-white/10 text-white px-8 py-4 rounded-lg font-bold hover:bg-white/20 transition-all pixel-button">
              Start Shopping
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

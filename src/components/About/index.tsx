"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import AboutMainTab from "./AboutMainTab";
import AboutFAQTab from "./AboutFAQTab";
import AboutHowToUseTab from "./AboutHowToUseTab";

export default function About() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"main" | "faq" | "how-to-use">(
    "main"
  );

  const tabs = [
    { id: "main", label: "About" },
    { id: "faq", label: "FAQ" },
    { id: "how-to-use", label: "How to Use" },
  ];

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
          About PAKKU
        </h1>

        <div className="flex justify-center mb-8">
          <div
            className="flex space-x-2 p-2 rounded-full bg-white/5 border border-white/10"
            role="tablist"
            aria-label="About page navigation"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`hover-lift press focus-glow ring-0 px-6 py-3 rounded-full font-medium transition-all pixel-button ${
                    isActive
                      ? "bg-cyan-500 text-black shadow-lg"
                      : "text-white/80 hover:text-cyan-400 hover:bg-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab content */}
        {activeTab === "main" && <AboutMainTab />}
        {activeTab === "faq" && <AboutFAQTab />}
        {activeTab === "how-to-use" && <AboutHowToUseTab />}
      </div>
    </div>
  );
}

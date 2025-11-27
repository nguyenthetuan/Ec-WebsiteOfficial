"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { Suspense } from "react";
import Loading from "@/components/UI/Loading";

function SearchPhotoContent() {
  const router = useRouter();
  const find = async (image: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      localStorage.setItem("searchImageData", base64String);
      localStorage.setItem(
        "searchImageFile",
        JSON.stringify({
          name: image.name,
          type: image.type,
          size: image.size,
        })
      );
      const formData = new FormData();
      formData.append("SearchType", "image");
      formData.append("SearchTerm", "");
      formData.append("ImageFile", image);

      axios
        .post("/api/account/history/create", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((res) => {
          router.push(`/search?searchType=photo`);
        })
        .catch((error) => {
          console.error("Error uploading image:", error);
          router.push(`/search?searchType=photo`);
        });
    };
    reader.readAsDataURL(image);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 relative z-10">
      <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
        {/* Beta Notice */}
        <div className="mb-6 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-4 text-sm text-yellow-100">
          <div className="flex items-start gap-3">
            <span className="text-lg">🧪</span>
            <div className="space-y-2">
              <p className="font-semibold text-yellow-50">
                Image search is currently in beta.
              </p>
              <p>
                You can upload images, but we are still validating match rates.
                For more reliable results, please use keyword search or product
                URL search.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => router.push("/search")}
                  className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-white/10 text-white border-white/20 hover:bg-white/20 hover:border-cyan-400/40 px-4 py-2 text-sm"
                >
                  🔍 Switch to keyword search
                </button>
                <button
                  onClick={() => router.push("/search/url")}
                  className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-transparent text-white/90 border-white/15 hover:text-cyan-400 hover:border-cyan-400/40 px-4 py-2 text-sm border border-white/20"
                >
                  🔗 Search by product URL
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-white mb-2 pixel-font text-center">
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
            className="lucide lucide-sparkles inline w-8 h-8 text-cyan-400 mr-2"
          >
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
            <path d="M5 3v4" />
            <path d="M19 17v4" />
            <path d="M3 5h4" />
            <path d="M17 19h4" />
          </svg>
          AI Photo Search
        </h2>

        <p className="text-white/80 text-center mb-8 pixel-text">
          Drop an image and let our AI find the exact product in Japan
        </p>

        {/* Dropzone */}
        <div className="relative border-3 border-dashed rounded-2xl p-12 text-center transition-all duration-300 border-white/30 hover:border-cyan-400 hover:bg-cyan-400/10">
          <div className="space-y-6">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-cyan-400 to-blue-400 rounded-2xl flex items-center justify-center">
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
                className="lucide lucide-upload w-12 h-12 text-white"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <div>
              <p className="text-xl font-semibold text-white mb-2 pixel-font">
                Drop your image here, or browse
              </p>
              <p className="text-white/60 pixel-text">
                JPEG, PNG are allowed • Max 10MB
              </p>
            </div>
          </div>
          <input
            type="file"
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                find(file);
                const reader = new FileReader();
                reader.readAsDataURL(file);
              }
              e.target.value = null;
            }}
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button className="hover-lift press focus-glow ring-0 flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-4 px-6 rounded-xl font-bold transition-all transform hover:scale-105 pixel-button flex items-center justify-center space-x-2">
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
              className="lucide lucide-upload w-5 h-5"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <span>Browse Files</span>
          </button>

          <button className="hover-lift press focus-glow ring-0 flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-black py-4 px-6 rounded-xl font-bold transition-all transform hover:scale-105 pixel-button flex items-center justify-center space-x-2">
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
              className="lucide lucide-camera w-5 h-5"
            >
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
              <circle cx="12" cy="13" r="3" />
            </svg>
            <span>Use Camera</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SearchPhoto() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center w-full h-[40vh]">
        <Loading />
      </div>
    }>
      <SearchPhotoContent />
    </Suspense>
  );
}

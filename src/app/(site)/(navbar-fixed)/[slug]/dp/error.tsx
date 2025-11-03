"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error("💥 Product page crashed:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white px-6 py-20 text-center">
      <div className="max-w-md">
        <div className="mb-6 text-6xl animate-pulse">⚠️</div>

        <h1 className="text-3xl font-bold mb-3">Something went wrong</h1>

        <p className="text-white/70 mb-8">
          We couldn’t load this product right now.
          <br />
          Please try again later or explore other items.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white font-medium rounded-lg transition-all hover:scale-105"
          >
            Try Again
          </button>

          <Link
            href="/"
            className="px-5 py-2.5 bg-white/10 border border-white/20 text-white/80 rounded-lg hover:text-cyan-400 hover:border-cyan-400/40 transition-all hover:scale-105"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

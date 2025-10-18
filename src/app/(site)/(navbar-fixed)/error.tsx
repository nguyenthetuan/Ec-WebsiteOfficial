"use client";

import Lottie from "lottie-react";
import networkError from "@/animations/network-error.json";

export default function ProductError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center text-white mb-10">
      <Lottie
        animationData={networkError}
        loop={false}
        autoPlay={true}
        className="w-[400px] h-[400px]"
      />
      <p className="text-gray-400 mb-6">{error.message}</p>
      <button
        onClick={() => reset()}
        className="bg-cyan-500 text-black px-4 py-2 rounded hover:bg-cyan-400"
      >
        Try Again
      </button>
    </div>
  );
}

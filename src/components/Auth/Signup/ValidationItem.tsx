"use client";

import { Check } from "lucide-react";

export default function ValidationItem({
  isValid,
  text,
}: {
  isValid: boolean;
  text: string;
}) {
  return (
    <div className="flex items-center space-x-3">
      <div
        className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-all ${
          isValid
            ? "bg-green-500 text-white"
            : "bg-gray-700 border border-gray-600"
        }`}
      >
        {isValid && <Check size={14} strokeWidth={3} />}
      </div>
      <span
        className={`text-sm transition-colors ${
          isValid ? "text-green-400 font-medium" : "text-gray-400"
        }`}
      >
        {text}
      </span>
    </div>
  );
}

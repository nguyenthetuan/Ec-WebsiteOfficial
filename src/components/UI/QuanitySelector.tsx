"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
}: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-gray-300 px-2 py-1 bg-white">
      <button
        onClick={onDecrease}
        aria-label="Decrease quantity"
        className="flex items-center justify-center w-7 h-7 rounded-full text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent transition"
        disabled={quantity === 1}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>

      <span className="w-[40px] text-center font-bold text-gray-800">
        {quantity}
      </span>

      <button
        onClick={onIncrease}
        aria-label="Increase quantity"
        className="flex items-center justify-center w-7 h-7 rounded-full text-gray-700 hover:bg-gray-100 transition"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

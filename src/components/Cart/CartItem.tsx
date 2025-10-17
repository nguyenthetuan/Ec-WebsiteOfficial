"use client";

import Image from "next/image";
import type { Product } from "@/types/product";
import QuantitySelector from "../UI/QuanitySelector";
import { useState } from "react";

const CartItem = ({ item }: { item: Product }) => {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="flex items-start space-x-6 py-6 border-b border-white/20 last:border-b-0">
      <div className="w-32 h-32 flex items-center justify-center bg-gray-800 rounded-md overflow-hidden">
        <Image
          src={item.ImageUrl}
          alt={item.Name}
          width={128}
          height={128}
          className="object-contain"
        />
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-bold text-white mb-2 pixel-font line-clamp-2">
          {item.Name}
        </h3>

        <div className="space-y-2 mb-4">
          {/* <div className="flex items-center space-x-2">
            <span className="text-sm text-white/60">Quantity</span>
            <QuantitySelector
              value={quantity}
              onChange={setQuantity}
              step={1}
            />
          </div> */}

          <div className="text-sm text-white/70">
            <div>Price: ￥{item.Price?.toLocaleString()}</div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-white/60">Option:</span>
            <select className="hover-lift focus-glow ring-0 px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-sm text-white">
              <option value="Standard Plan">Standard Plan</option>
              <option value="Premium Plan">Premium Plan</option>
            </select>
            <span className="text-sm text-white/70">USD $4.50</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="hover-lift press focus-glow ring-0 p-2 text-white/40 hover:text-pink-400 transition-colors">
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
              className="lucide lucide-heart w-5 h-5"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
            </svg>
          </button>

          <button className="hover-lift press focus-glow ring-0 p-2 text-white/40 hover:text-pink-400 transition-colors">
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
              className="lucide lucide-trash2 w-5 h-5"
            >
              <path d="M3 6h18"></path>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              <line x1="10" x2="10" y1="11" y2="17"></line>
              <line x1="14" x2="14" y1="11" y2="17"></line>
            </svg>
          </button>
        </div>
      </div>

      <div className="text-right">
        <div className="text-sm text-white/60 mb-1">Subtotal:</div>
        <div className="text-2xl font-bold neo-gradient pixel-font">
          ￥{item.Price?.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default CartItem;

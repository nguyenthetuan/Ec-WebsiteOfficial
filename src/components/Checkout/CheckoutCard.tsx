"use client";

import type { Product } from "@/types/product";
import SafeImage from "../UI/SafeImage";

interface Props {
  item: Product;
}

const CheckoutCard = ({ item }: Props) => {
  return (
    <div className="flex items-start space-x-6 py-6 border-b border-white/20 last:border-b-0">
      {/* Product Image */}
      <div className="w-32 h-32 flex items-center justify-center bg-gray-800 rounded-md overflow-hidden">
        <SafeImage
          src={item.ImageUrl}
          alt={item.Name}
          width={128}
          height={128}
          className="object-contain"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1">
        <h3 className="text-xl font-bold text-white mb-2 pixel-font line-clamp-2">
          {item.Name_EN || item.Name}
        </h3>

        <div className="space-y-2 mb-4">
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
      </div>

      {/* Price & Checkout */}
      <div className="text-right">
        <div className="text-sm text-white/60 mb-1">Subtotal:</div>
        <div className="text-2xl font-bold neo-gradient pixel-font">
          ￥{item.Price?.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default CheckoutCard;

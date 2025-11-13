"use client";

import { Star } from "lucide-react";
import { useState } from "react";

interface StarRatingProps {
  rating: number;
  total?: number;
  size?: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
}

const RatingStar = ({
  rating,
  total = 5,
  size = 24,
  onChange,
  readOnly = false,
}: StarRatingProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const displayValue = hovered ?? rating;

  return (
    <div className="flex items-center justify-center gap-1">
      {Array.from({ length: total }, (_, i) => {
        const index = i + 1;
        const isFilled = index <= displayValue;

        return (
          <button
            key={index}
            type="button"
            disabled={readOnly}
            onMouseEnter={() => !readOnly && setHovered(index)}
            onMouseLeave={() => !readOnly && setHovered(null)}
            onClick={() => !readOnly && onChange?.(index)}
            className={`transition-transform ${
              !readOnly ? "hover:scale-110 cursor-pointer" : "cursor-default"
            }`}
            aria-label={`Rate ${index} star${index > 1 ? "s" : ""}`}
          >
            <Star
              size={size}
              className={
                isFilled
                  ? "fill-yellow-400 text-yellow-400"
                  : !readOnly && "text-gray-600 hover:text-yellow-400"
              }
            />
          </button>
        );
      })}
    </div>
  );
};

export default RatingStar;

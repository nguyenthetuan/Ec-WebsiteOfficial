import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number; // e.g. 4.3
  total?: number;
  size?: number;
}

const RatingStar = ({ rating, total = 5, size = 24 }: StarRatingProps) => {
  const fullStars = Math.floor(rating);
  const decimal = rating - fullStars;

  return (
    <div className="flex items-center justify-center gap-1">
      {Array.from({ length: total }, (_, i) => {
        if (i < fullStars) {
          // ✅ Fully filled star
          return (
            <Star
              key={i}
              size={size}
              className="fill-yellow-400 text-yellow-400"
            />
          );

          return (
            <div key={i} className="relative inline-block">
              <Star size={size} className="text-gray-600" />
              <div
                className="absolute top-0 left-0 overflow-hidden"
                style={{
                  width: `${decimal * 100}%`,
                  height: "100%",
                  color: "#facc15", // Tailwind's yellow-400
                  maskImage:
                    "linear-gradient(to right, black 100%, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to right, black 100%, transparent)",
                }}
              >
                <Star size={size} className="fill-yellow-400 text-yellow-400" />
              </div>
            </div>
          );
        } else {
          return <Star key={i} size={size} className="text-gray-600" />;
        }
      })}
    </div>
  );
};

export default RatingStar;

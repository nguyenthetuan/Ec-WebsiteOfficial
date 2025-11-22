import { Heart } from "lucide-react";

const EmptyWishlist = () => {
  return (
    <div className="text-center py-16">
      <div className="w-24 h-24 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
        <span className="text-4xl">
          <Heart className="w-10 h-10" />
        </span>
      </div>
      <h3 className="text-xl font-semibold text-white mb-2 pixel-font">
        Your wishlist is empty
      </h3>
      <p className="text-white/60">Add some products to get started</p>
    </div>
  );
};

export default EmptyWishlist;

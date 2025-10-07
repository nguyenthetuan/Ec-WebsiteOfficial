"use client";

import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";
import OrderSummary from "./OrderSummary";

const data = [
  {
    ID: "rak-002",
    Name: "Sony WH-1000XM5 Wireless Headphones",
    Price: 39800,
    usdPrice: 265.3333333333333,
    ImageUrl:
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400",
    serviceFee: 2.5,
    option: "Standard Plan",
    optionPrice: 4.5,
    quantity: 1,
  },
  {
    ID: "rak-003",
    Name: "Uniqlo Heattech Ultra Warm Crew Neck T-Shirt",
    Price: 1990,
    usdPrice: 13.266666666666667,
    ImageUrl:
      "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400",
    serviceFee: 2.5,
    option: "Standard Plan",
    optionPrice: 4.5,
    quantity: 2,
  },
];

const Cart = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      <button className="hover-lift press focus-glow ring-0 mb-6 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors">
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
          className="lucide lucide-arrow-left w-5 h-5"
        >
          <path d="M12 19l-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        Back
      </button>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-white mb-2 pixel-font">
              Your Bag
            </h1>
            <p className="text-white/80 mb-8">
              Items in your bag not reserved - check out now to make them yours.
            </p>
            {data.length === 0 ? (
              <EmptyCart />
            ) : (
              data.map((item) => <CartItem key={item.ID} item={item} />)
            )}
          </div>
        </div>
        <div className="lg:col-span-1">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
};

export default Cart;

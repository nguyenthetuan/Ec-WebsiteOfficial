"use client";

import {
  Search,
  BadgeDollarSign,
  ShoppingCart,
  PackageSearch,
  CreditCard,
  Truck,
  LifeBuoy,
  Building,
  Download,
  Play,
} from "lucide-react";

const steps = [
  {
    step: 1,
    title: "Discover",
    icon: <Search className="w-8 h-8" />,
    desc: "Search by keyword, photo, category, or paste a product URL from Japan-based stores.",
    points: ["Word Search", "Photo Search", "Category Browse", "URL Import"],
    button: "Start Searching",
  },
  {
    step: 2,
    title: "Compare",
    icon: <BadgeDollarSign className="w-8 h-8" />,
    desc: "Review prices, currency conversion, and availability across stores.",
    points: [
      "Real-time prices",
      "Currency conversion",
      "Store ratings",
      "Availability check",
    ],
    button: "Compare Prices",
  },
  {
    step: 3,
    title: "Add to Cart",
    icon: <ShoppingCart className="w-8 h-8" />,
    desc: "Add items to your cart with the right quantity and options.",
    points: [
      "Select quantity",
      "Choose options",
      "Service fees",
      "Cart management",
    ],
    button: "Add Items",
  },
  {
    step: 4,
    title: "Plan & Coverage",
    icon: <PackageSearch className="w-8 h-8" />,
    desc: "Choose shipping plan and optional coverage that fit your timeline and risk profile.",
    points: [
      "Shipping methods",
      "Delivery timeline",
      "Insurance options",
      "Coverage plans",
    ],
    button: "Select Plan",
  },
  {
    step: 5,
    title: "Checkout",
    icon: <CreditCard className="w-8 h-8" />,
    desc: "Complete payment securely using your preferred method.",
    points: ["Credit cards", "PayPal", "Bank transfer", "Secure processing"],
    button: "Pay Securely",
  },
  {
    step: 6,
    title: "Tracking",
    icon: <Truck className="w-8 h-8" />,
    desc: "Track your order as it moves through every milestone—from purchase instruction to export and delivery.",
    points: [
      "Purchase Instruction",
      "In Transit to WH",
      "Arrived at WH",
      "Ready to Export",
      "Shipped",
      "Delivered",
    ],
    button: "Track Order",
  },
  {
    step: 7,
    title: "Aftercare",
    icon: <LifeBuoy className="w-8 h-8" />,
    desc: "Get support for post-purchase questions or returns where applicable.",
    points: [
      "Customer support",
      "Return assistance",
      "Issue resolution",
      "Quality guarantee",
    ],
    button: "Get Support",
  },
];

const StepCard = ({ step, title, icon, desc, points, button, isLast }) => (
  <div className="relative h-full flex flex-col">
    {!isLast && (
      <div className="absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 -translate-y-1/2 z-0" />
    )}
    <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover-lift press focus-glow tilt transition-all hover:shadow-xl hover:shadow-cyan-500/20 relative z-10 flex flex-col h-full">
      <div className="text-center mb-4">
        <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-violet-400 rounded-full flex items-center justify-center mx-auto mb-3 text-black">
          {icon}
        </div>
        <div className="text-sm font-bold text-cyan-400 mb-1">STEP {step}</div>
        <h3 className="text-xl font-bold text-white pixel-font mb-3">
          {title}
        </h3>
      </div>
      <p className="text-white/80 text-sm leading-relaxed mb-4">{desc}</p>
      <div className="space-y-2 mb-4 flex-grow">
        {points.map((p) => (
          <div key={p} className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
            <span className="text-white/70 text-xs">{p}</span>
          </div>
        ))}
      </div>
      <button className="mt-auto w-full bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-lg text-sm font-medium transition-all hover-lift press focus-glow border border-white/20 hover:border-cyan-400/40">
        {button}
      </button>
    </div>
  </div>
);

export default function HowItWorks() {
  return (
    <div className="space-y-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-cyan-400 pixel-font mb-4">
          How It Works
        </h2>
        <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
          From discovery to delivery, PAKKU guides you through a transparent,
          step-by-step flow designed for international buyers.
        </p>
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-3 gap-8 relative items-stretch">
          {steps.map((s, i) => (
            <StepCard key={s.step} {...s} isLast={i === steps.length - 1} />
          ))}
        </div>
      </div>

      {/* Mobile layout */}
      <div className="lg:hidden">
        <div className="flex space-x-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {steps.map((s, i) => (
            <div key={s.step} className="flex-shrink-0 w-80 snap-center">
              <StepCard {...s} isLast={i === steps.length - 1} />
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <p className="text-white/60 text-sm">← Swipe to see all steps →</p>
        </div>
      </div>

      {/* Business section */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-6 mt-12">
        <div className="flex items-center space-x-3 mb-3">
          <Building className="w-6 h-6 text-purple-400" />
          <h3 className="text-lg font-bold text-purple-300 pixel-font">
            For Business Buyers
          </h3>
        </div>
        <p className="text-white/80 mb-4">
          <strong>Bulk Purchase</strong> (box-level wholesale) is available for
          verified business buyers only. Access special wholesale rates, volume
          discounts, and business-friendly terms when ordering products by the
          case or pallet for distribution or retail.
        </p>
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-bold hover:from-purple-400 hover:to-pink-400 transition-all hover-lift press focus-glow pixel-button">
          Learn About Bulk Purchase
        </button>
      </div>

      {/* CTA section */}
      <div className="text-center mt-12 pt-8 border-t border-white/10">
        <h3 className="text-2xl font-bold text-white mb-4 pixel-font">
          Ready to Start?
        </h3>
        <p className="text-white/70 mb-6">
          Join thousands of satisfied customers who trust PAKKU for authentic
          Japanese products
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-8 py-4 rounded-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-all pixel-button flex items-center justify-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Download PDF Guide</span>
          </button>
          <button className="hover-lift press focus-glow ring-0 bg-white/10 text-white px-8 py-4 rounded-lg font-bold hover:bg-white/20 transition-all pixel-button flex items-center justify-center space-x-2">
            <Play className="w-5 h-5" />
            <span>Watch Demo</span>
          </button>
        </div>
      </div>
    </div>
  );
}

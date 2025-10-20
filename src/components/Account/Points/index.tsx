"use client";
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  Coins,
  Settings,
  TrendingUp,
} from "lucide-react";
import TransactionHistory from "./TransactionHistory";

const PointsPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      {/* Back button */}
      <button className="hover-lift press focus-glow ring-0 mb-6 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors">
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Account</span>
      </button>

      {/* Header */}
      <div className="flex items-center space-x-3 mb-8">
        <Coins className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white pixel-font">
          Pakku Points
        </h1>
      </div>

      {/* Points balance */}
      <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white pixel-font">
            Points Balance
          </h2>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-400 text-sm">Active</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Available points */}
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg p-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                <Coins className="w-8 h-8 text-black" />
              </div>
              <div>
                <div className="text-3xl font-bold text-white pixel-font">
                  0
                </div>
                <div className="text-cyan-400 text-lg">≈ $0.00 USD</div>
                <div className="text-white/60 text-sm">Available Points</div>
              </div>
            </div>
          </div>

          {/* No expiring points */}
          <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <Clock className="w-8 h-8 text-black" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white pixel-font">
                  All Good
                </div>
                <div className="text-green-400 text-lg">No Expiring Points</div>
                <div className="text-white/60 text-sm">Next 30 days</div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          {[
            { label: "Active Lots", value: 0 },
            { label: "From Orders", value: 0 },
            { label: "From Bonuses", value: 0 },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-lg font-bold text-white">{item.value}</div>
              <div className="text-white/60 text-sm">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* History */}
      <div className="mt-8 bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-white mb-6 pixel-font flex items-center space-x-2">
          <Settings className="w-6 h-6 text-cyan-400" />
          <span>Transaction History</span>
        </h2>
        <div className="items-center  justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-gift w-16 h-16 text-white/40 mx-auto mb-4"
          >
            <rect x="3" y="8" width="18" height="4" rx="1"></rect>
            <path d="M12 8v13"></path>
            <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path>
            <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"></path>
          </svg>
          <h3 className="text-xl font-semibold text-white mb-2 pixel-font text-center">
            No point lots yet
          </h3>
          <div className="text-center text-white/70 text-sm py-8">
            Make your first purchase to start earning points
          </div>
        </div>
      </div>
      <TransactionHistory />
      {/* Info Section */}
      <div className="mt-8 bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-4 pixel-font">
          How Pakku Points Work
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <TrendingUp className="w-6 h-6 text-black" />,
              title: "Earn Points",
              desc: "Get 1% back on every purchase as Pakku Points",
              bg: "from-green-500 to-emerald-500",
            },
            {
              icon: <Coins className="w-6 h-6 text-black" />,
              title: "Use Points",
              desc: "Use up to 50% of your order total with points (1pt = $0.01)",
              bg: "from-cyan-500 to-blue-500",
            },
            {
              icon: <AlertTriangle className="w-6 h-6 text-black" />,
              title: "Stay Informed",
              desc: "Points may expire after inactivity — keep using them!",
              bg: "from-yellow-500 to-orange-500",
            },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div
                className={`w-12 h-12 bg-gradient-to-r ${item.bg} rounded-full flex items-center justify-center mx-auto mb-3`}
              >
                {item.icon}
              </div>
              <h3 className="font-bold text-white mb-2">{item.title}</h3>
              <p className="text-white/70 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PointsPage;

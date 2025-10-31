"use client"

export default function ShippingEstimator() {
    return (
      <div className="w-full max-w-3xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex space-x-4">
            <button className="px-4 py-2 rounded-lg font-medium transition-all bg-cyan-500 text-black">
              Shipping Cost Estimator
            </button>
            <button className="px-4 py-2 rounded-lg font-medium transition-all text-white/70 hover:text-white hover:bg-white/10">
              Rate Table
            </button>
          </div>
          <button className="text-white/60 hover:text-white">✕</button>
        </div>
  
        {/* Content */}
        <div className="p-6">
          <div className="space-y-4">
            {/* Input Grid */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
              <select className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white col-span-2">
                <option>United States</option>
                <option>Japan</option>
                <option>Australia</option>
              </select>
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="ZIP"
              />
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="Weight (kg)"
              />
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="L (cm)"
              />
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="W (cm)"
              />
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="H (cm)"
              />
            </div>
  
            {/* Rate Options */}
            <div className="grid md:grid-cols-4 gap-3">
              {[
                { name: "EMS", price: "$28.00", details: "3–7 days • Tracking ✓" },
                { name: "Air Parcel", price: "$24.00", details: "6–10 days • Tracking ✓" },
                { name: "Surface Mail", price: "$17.00", details: "1–3 months • Tracking ✓" },
                { name: "DHL", price: "$57.00", details: "2–5 days • Tracking ✓", active: true },
              ].map((service) => (
                <button
                  key={service.name}
                  className={`text-left p-4 rounded-lg border ${
                    service.active
                      ? "border-cyan-400 bg-cyan-500/10"
                      : "border-white/20 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="text-white font-bold">{service.name}</div>
                  <div className="text-cyan-400 text-xl font-extrabold mt-1">
                    {service.price}
                  </div>
                  <div className="text-2xl font-bold text-cyan-400 pixel-font">
                    {service.price}
                  </div>
                  <div className="text-white/60 text-sm">{service.details}</div>
                </button>
              ))}
            </div>
  
            {/* Footer */}
            <div className="border-t border-white/10 pt-4 flex items-center justify-between">
              <div className="text-white/80">
                Cheapest → <span className="font-semibold text-cyan-400">SURFACE</span>
              </div>
              <button className="px-4 py-2 rounded bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold">
                Select Service
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
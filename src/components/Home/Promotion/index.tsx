const Promotion = () => {
  return (
    <div className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 pixel-font text-white">
            Why Choose Our Service?
          </h2>
          <p className="text-xl max-w-2xl mx-auto text-gray-400">
            Get exactly what you need from Japan with minimal effort and maximum
            results
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="text-center group">
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center transition-colors pixel-border shadow-lg bg-gray-800 group-hover:bg-gray-700">
                <svg
                  viewBox="0 0 16 16"
                  className="w-8 h-8 text-blue-500 group-hover:scale-110 transition-transform"
                  fill="currentColor"
                >
                  <path d="M2 2h4v2H4v2H2V2zm0 4h2v2H2V6zm2 2h2v2H4V8zm2 2h2v2H6v-2zm2 2h2v2H8v-2z"></path>
                  <path d="M10 8h2v2h-2V8zm2 2h2v2h-2v-2zm2 2h2v2h-2v-2z"></path>
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 pixel-font text-white">
              🔍 Japan-Wide Deal Finder
            </h3>
            <p className="leading-relaxed text-lg text-gray-400">
              Instantly scan leading Japanese marketplaces and surface the best
              offers first.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="text-center group">
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center transition-colors pixel-border shadow-lg bg-gray-800 group-hover:bg-gray-700">
                <svg
                  viewBox="0 0 16 16"
                  className="w-8 h-8 text-red-500 group-hover:scale-110 transition-transform"
                  fill="currentColor"
                >
                  <path d="M2 6h4v2H2V6zm4 0h2v2H6V6zm2-2h2v2H8V4zm2 2h2v2h-2V6zm0 2h2v2h-2V8zm-2 2h2v2H8v-2zm-2 0h2v2H6v-2zm-2 0h4v2H4v-2z"></path>
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 pixel-font text-white">
              🔗 Any URL, We Buy It
            </h3>
            <p className="leading-relaxed text-lg text-gray-400">
              Paste a product link—our team handles purchase, payment, and
              worldwide shipping for you.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="text-center group">
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center transition-colors pixel-border shadow-lg bg-gray-800 group-hover:bg-gray-700">
                <svg
                  viewBox="0 0 16 16"
                  className="w-8 h-8 text-green-500 group-hover:scale-110 transition-transform"
                  fill="currentColor"
                >
                  <path d="M4 2h8v2H4V2zm-2 2h2v8H2V4zm12 0h2v8h-2V4zm-10 8h8v2H4v-2z"></path>
                  <path d="M6 6h4v4H6V6z"></path>
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 pixel-font text-white">
              💰 Lowest Fees. Guaranteed.
            </h3>
            <p className="leading-relaxed text-lg text-gray-400">
              Transparent flat-rate service fee—no hidden costs, so more margin
              stays in your pocket.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promotion;

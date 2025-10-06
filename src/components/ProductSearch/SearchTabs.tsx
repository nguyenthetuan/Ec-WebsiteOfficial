const SearchTabs = () => {
  return (
    <div className="relative z-10 bg-black/40 backdrop-blur-sm border-b border-cyan-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back button */}
        <button className="hover-lift press focus-glow ring-0 mb-4 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors">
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
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          <span className="font-medium">Back to Search</span>
        </button>

        {/* Mode selection buttons */}
        <div className="flex justify-center gap-2 mb-6">
          <button className="hover-lift press focus-glow ring-0 px-6 py-3 rounded-xl font-medium transition-all pixel-button transform hover:scale-105 bg-white text-gray-900 shadow-xl border-2 border-cyan-200">
            <span className="inline-flex items-center gap-2">
              <span>📝 Word</span>
            </span>
          </button>

          <button className="hover-lift press focus-glow ring-0 px-6 py-3 rounded-xl font-medium transition-all pixel-button transform hover:scale-105 bg-white/10 text-white/80 hover:bg-white/20 border border-white/20">
            <span className="inline-flex items-center gap-2">
              <span>📸 Photo</span>
              <span className="rounded-full bg-yellow-400/20 px-2 py-0.5 text-xs font-semibold text-yellow-200">
                Beta
              </span>
            </span>
          </button>

          <button className="hover-lift press focus-glow ring-0 px-6 py-3 rounded-xl font-medium transition-all pixel-button transform hover:scale-105 bg-white/10 text-white/80 hover:bg-white/20 border border-white/20">
            <span className="inline-flex items-center gap-2">
              <span>📂 Categories</span>
            </span>
          </button>

          <button className="hover-lift press focus-glow ring-0 px-6 py-3 rounded-xl font-medium transition-all pixel-button transform hover:scale-105 bg-white/10 text-white/80 hover:bg-white/20 border border-white/20">
            <span className="inline-flex items-center gap-2">
              <span>🔗 URL</span>
            </span>
          </button>
        </div>

        {/* Search bar */}
        <div className="flex items-center space-x-4">
          <select className="hover-lift press focus-glow ring-0 px-4 py-3 bg-black/60 text-white rounded-lg font-medium border border-white/20">
            <option value="ALL">ALL ▼</option>
            <option value="ELECTRONICS">📱 Electronics</option>
            <option value="CAMERAS">📷 Cameras</option>
            <option value="GAMING">🎮 Gaming</option>
          </select>

          <div className="flex-1 relative">
            <input
              type="text"
              placeholder='Enter keywords like "Pokemon cards", "Sony camera", "Uniqlo shirt"...'
              className="hover-lift focus-glow ring-0 w-full px-6 py-3 bg-black/60 border border-white/20 rounded-lg text-white placeholder-white/40 text-lg transition-all duration-200 hover:border-cyan-400/40 hover:shadow-md"
            />
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none"></div>
          </div>

          <button className="btn-primary">
            <span>🔍</span>
            <span>SEARCH</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchTabs;

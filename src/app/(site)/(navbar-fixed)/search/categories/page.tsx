const SearchCategories = () => {
  const categories = [
    { icon: "👘", name: "Fashion" },
    { icon: "📱", name: "Electronics" },
    { icon: "🎮", name: "Toys & Games" },
    { icon: "🎭", name: "Anime & Manga" },
    { icon: "🏠", name: "Home & Kitchen" },
    { icon: "💄", name: "Beauty" },
    { icon: "⚽", name: "Sports & Outdoors" },
    { icon: "🚗", name: "Automotive" },
    { icon: "📝", name: "Office Supplies" },
    { icon: "🍜", name: "Food & Beverages" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-3xl font-bold text-white mb-8 pixel-font text-center">
        🛍️ Browse Categories
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((cat, i) => (
          <button
            key={i}
            className="hover-lift press focus-glow ring-0 bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl hover:border-cyan-400/40 transition-all transform hover:-translate-y-1 group text-center"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
              {cat.icon}
            </div>
            <h3 className="font-bold text-white pixel-font">{cat.name}</h3>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchCategories;

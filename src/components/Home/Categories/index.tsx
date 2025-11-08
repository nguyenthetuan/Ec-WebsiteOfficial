import { getAllCategories } from "@/lib/api/category";

export default async function Categories() {
  const categories = await getAllCategories({
    pageIndex: 1,
    pageSize: 8,
  });

  return (
    <div className="mt-6 flex gap-3 overflow-x-auto justify-center mx-auto px-4 lg:px-0 scrollbar-hide">
      {categories.Data.map((cat) => (
        <button
          key={cat.ID}
          className="hover-lift press focus-glow ring-0 rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium border border-white text-white bg-white/5 hover:text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-500 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-400/25 transition-all duration-300 whitespace-nowrap"
          tabIndex={0}
        >
          {cat.Name_EN}
        </button>
      ))}
    </div>
  );
}

// app/MarketSection.tsx
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { getAllProducts } from "@/lib/api/products";
import MarketCard from "./MarketCard";
import type { Product } from "@/types/product";

export default async function MarketSection({ market }: { market: string }) {
  try {
    const res = await getAllProducts({
      market,
      pageIndex: "1",
      pageSize: "8",
    });

    const products = res?.Data || [];

    return (
      <section className="py-8" data-evt="shop_section_impression">
        <div className="flex flex-col space-y-4 md:flex-row items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-xl shadow-lg">
              🛒
            </div>
            <div>
              <h2 className="text-2xl font-bold text-cyan-400 pixel-font">
                Featured from {market}
              </h2>
              <p className="text-white/70 text-sm">
                Handpicked deals and trending items
              </p>
            </div>
          </div>

          <Link href={`/search?market=${market}`}>
            <button className="hover-lift press focus-glow ring-0 flex items-center space-x-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white/80 hover:text-cyan-400 hover:border-cyan-400/40 transition-all">
              <span className="font-medium">View All</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center text-white/60 py-10">
            ⚠️ No products found for {market}.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-6 gap-4 pb-4 md:pb-0">
            {products.map((product: Product) => (
              <MarketCard key={product.ID} item={product} />
            ))}
          </div>
        )}
      </section>
    );
  } catch {
    return (
      <section className="py-8">
        <div className="border border-red-500/20 bg-red-500/5 text-red-300 py-10 text-center rounded-lg">
          ⚠️ Unable to load products from {market} at the moment.
        </div>
      </section>
    );
  }
}

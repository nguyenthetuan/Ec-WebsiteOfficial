import { Metadata } from "next";
import { getAllProducts } from "@/lib/api/products";
import ProductCard from "@/components/Shop/ProductCard";
import Pagination from "@/components/Common/Pagination";
import { Product } from "@/types/product";
interface Props {
  searchParams: {
    categoryId?: string;
    nameSearch?: string;
    market?: string;
    pageIndex?: string;
    pageSize?: string;
  };
}

interface ProductData {
  Data: Product[];
  totalRow: number;
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const params = await searchParams;
  const query = params.nameSearch || "all products";
  const market = params.market || "All Markets";

  return {
    title: `Buy ${query} on ${market} | Pakku`,
    description: `Browse ${query} available from ${market}. Find the best deals and new arrivals on Pakku.`,
    openGraph: {
      title: `${query} on ${market} | Pakku`,
      description: `Explore ${query} deals from ${market} on Pakku.`,
    },
  };
}

export default async function ProductSearchPage({ searchParams }: Props) {
  const params = await searchParams;

  const {
    categoryId = "0",
    nameSearch = "",
    market = "",
    pageIndex = "1",
    pageSize = "20",
  } = params;

  const data: ProductData = await getAllProducts({
    categoryId,
    nameSearch,
    market,
    pageIndex,
    pageSize,
  });
  const products = data?.Data || [];
  const total = data?.totalRow || 0;

  const currentPage = parseInt(pageIndex);
  const perPage = parseInt(pageSize);

  return (
    <div className="max-w-7xl px-2 md:px-6 py-12 mx-auto">
      <div className="relative z-10 max-w-7xl mx-auto lg:px-8 py-8">
        {/* Title */}
        <div className="mb-6">
          {nameSearch ? (
            <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
              Search Results for "{nameSearch}"
            </h2>
          ) : (
            <h2 className="text-2xl font-bold text-white mb-2 pixel-font">
              All Products
            </h2>
          )}
          <p className="text-white/70 pixel-text">
            Found {total.toLocaleString()} products
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((item: any) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>

        {/* No Products */}
        {products.length === 0 && (
          <div className="col-span-full py-20 text-center text-white text-3xl font-orbitron font-bold tracking-wider">
            No Products Found
          </div>
        )}

        {/* Pagination */}
        <Pagination
          total={total}
          currentPage={currentPage}
          pageSize={perPage}
          searchParams={params}
        />
      </div>
    </div>
  );
}

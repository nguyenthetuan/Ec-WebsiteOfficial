import ProductSearch from "@/components/ProductSearch";
import type { Metadata, ResolvingMetadata } from "next";
import { Suspense } from "react";
import Loading from "@/components/UI/Loading";

interface Props {
  searchParams: { nameSearch?: string };
}

export async function generateMetadata(
  { searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // Sửa lại để await searchParams
  const params = await searchParams; // <-- đây
  const query = params?.nameSearch?.trim() || "";

  if (!query) {
    return {
      title: "All Products | Pakku",
      description:
        "Search authentic Japanese products across multiple stores with Pakku’s intelligent search engine.",
      robots: { index: true, follow: true },
    };
  }

  return {
    title: `${query} | Product Search | Pakku`,
    description: `Find the best deals and authentic Japanese products for "${query}" on Pakku.`,
    robots: { index: true, follow: true },
    alternates: {
      canonical: `/search?nameSearch=${encodeURIComponent(query)}`,
    },
  };
}


export const dynamic = 'force-dynamic';

export default function ProductSearchPage() {
  return (
    <main>
      <Suspense fallback={
        <div className="flex items-center justify-center w-full h-[40vh]">
          <Loading />
        </div>
      }>
        <ProductSearch />
      </Suspense>
    </main>
  );
}

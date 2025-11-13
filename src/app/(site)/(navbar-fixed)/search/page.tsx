import ProductSearch from "@/components/ProductSearch";
import type { Metadata, ResolvingMetadata } from "next";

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


export default function ProductSearchPage() {
  return (
    <main>
      <ProductSearch />
    </main>
  );
}

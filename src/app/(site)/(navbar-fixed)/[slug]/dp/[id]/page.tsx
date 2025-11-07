import { getAllProducts, getProductDetail } from "@/lib/api/products";
import type { Metadata } from "next";
import ProductDetail from "@/components/ProductDetail";
import type { Product } from "@/types/product";
import { config } from "@/constants/config";
import { getReviewsByProductId } from "@/lib/api/review";
import { Review } from "@/types/review";

export const dynamicParams = true;
export const revalidate = 3600;

const SITE_URL = process.env.SITE_URL ?? "https://pakku.example.com";

export async function generateStaticParams() {
  try {
    const res = await getAllProducts({ pageIndex: "1", pageSize: "20" });
    const products = res?.Data || [];
    return products.map((p: any) => ({ id: p.ID.toString() }));
  } catch (err) {
    console.error("⚠️ Failed to generate static params:", err);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const { id } = await params;
  const product = (await getProductDetail(id))?.Data;

  if (!product) {
    return {
      title: "Product not found | Pakku",
      description: "This product could not be found.",
      robots: { index: false },
    };
  }

  const title = product.Name_EN || product.Name || "Product";
  const desc = product.Description?.slice(0, 160) || `Buy ${title} on Pakku.`;
  const url = `${SITE_URL}/product/${id}`;
  const image = product.ImageUrl ? [{ url: product.ImageUrl }] : [];

  return {
    title: `${title} | Pakku`,
    description: desc,
    alternates: { canonical: url },
    openGraph: { title, description: desc, url, images: image },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const token = (await config()).TOKEN;
  const productData = await getProductDetail(id);
  const reviewData = await getReviewsByProductId(id);
  const product: Product = productData?.Data;
  const reviews: Review[] = reviewData;
  return <ProductDetail product={product} reviews={reviews} />;
}

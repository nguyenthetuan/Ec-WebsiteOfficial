import { getAllProducts, getProductDetail } from "@/lib/api/products";
import type { Metadata } from "next";
import ProductDetail from "@/components/ProductDetail";
import type { Product } from "@/types/product";

export const dynamicParams = true;
export const revalidate = 3600; // 1 hour

const SITE_URL = process.env.SITE_URL ?? "https://pakku.example.com";

export async function generateStaticParams() {
  const res = await getAllProducts({ pageIndex: "1", pageSize: "100" });

  return res?.Data?.map((p: any) => ({
    id: p.ID.toString(),
  }));
}

export async function generateMetadata(
  props: { params: Promise<{ id: string }> } | { params: { id: string } }
): Promise<Metadata> {
  const paramsObj = "then" in props.params ? await props.params : props.params;
  const id = paramsObj.id;

  const product = (await getProductDetail(id)).Data;
  if (!product) {
    return {
      title: "Product not found | Pakku",
      description: "This product could not be found.",
      robots: { index: false },
    };
  }

  const title = product.Name_EN || product.Name || "Product";
  const desc =
    product.Description ||
    product.Description?.slice(0, 160) ||
    `Buy ${title} on Pakku.`;
  const url = `${SITE_URL}/product/${id}`;
  const images = product.ImageUrl ? [product.ImageUrl] : [];

  return {
    title: `${title} | Pakku`,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Pakku`,
      description: desc,
      url,
      images: images.length > 0 ? [{ url: images[0] }] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  const data = await getProductDetail(id);
  const product: Product = data?.Data;

  return <ProductDetail product={product} />;
}

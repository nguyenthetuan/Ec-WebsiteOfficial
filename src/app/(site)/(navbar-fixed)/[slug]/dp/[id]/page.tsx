import ProductDetail from "@/components/ProductDetail";
import { getProductDetail } from "@/lib/api/products";

export const dynamicParams = true;
export const revalidate = 3600;

const SITE_URL = process.env.SITE_URL ?? "https://pakku.example.com";

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const params = await props.params;

  const product = (await getProductDetail(params.id))?.Data;

  if (!product) {
    return {
      title: "Product not found | Pakku",
      description: "This product could not be found.",
      robots: { index: false },
    };
  }

  const title = product.Name_EN || product.Name || "Product";
  const desc = product.Description?.slice(0, 160) || `Buy ${title} on Pakku.`;
  const url = `${SITE_URL}/${params.slug}/dp/${params.id}`;
  const image = product.ImageUrl ? [{ url: product.ImageUrl }] : [];

  return {
    title: `${title} | Pakku`,
    description: desc,
    alternates: { canonical: url },
    openGraph: { title, description: desc, url, images: image },
  };
}

export default async function ProductDetailPage(props: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { id } = await props.params;

  return <ProductDetail id={id} />;
}

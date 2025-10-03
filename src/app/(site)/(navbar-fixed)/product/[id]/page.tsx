import ShopDetails from "@/components/ShopDetails";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Details Page | NextCommerce Nextjs E-commerce template",
  description: "This is Shop Details Page for NextCommerce Template",
  // other metadata
};

const ShopDetailsPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  return (
    <main>
      <ShopDetails id={id} />
    </main>
  );
};

export default ShopDetailsPage;

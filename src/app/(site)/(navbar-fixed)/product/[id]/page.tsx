import ShopDetails from "@/components/ShopDetails";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PAKKU Product",
  description: "PAKKU Product page",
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

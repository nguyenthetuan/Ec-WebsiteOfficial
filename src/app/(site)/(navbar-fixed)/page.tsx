import Hero from "@/components/Home/Hero";
import MainSearchInput from "@/components/Home/MainSearchInput";
import Market from "@/components/Home/Market";
import Promotion from "@/components/Home/Promotion";
import ScrollToProducts from "@/components/Home/ScrollToProducts.tsx";
import FCMNotificationToast from "@/components/Notification/FCMNotificationToast";
import { getAllProducts } from "@/lib/api/products";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | Pakku",
  description:
    "Shop authentic Japanese products easily with Pakku — your gateway to Mercari, Rakuten, Yahoo Shopping, and more, anywhere in the world.",
};

export default function HomePage({
  marketData,
}: {
  marketData: Record<string, any[]>;
}) {
  const markets = Object.keys(marketData);
  return (
    <main>
      <div className="min-h-screen">
        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
          <div className="max-w-[1150px] px-6 py-12 mx-auto">
            <Hero />
            <MainSearchInput />
            <FCMNotificationToast />
            <ScrollToProducts />
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
          <div className="max-w-[1150px] px-6 py-12 mx-auto space-y-16">
            {markets.map((name, index) => (
              <Market
                market={name}
                products={marketData[name]}
                key={`${index}-market`}
              />
            ))}
          </div>
        </div>

        <div>
          <Promotion />
        </div>
      </div>
    </main>
  );
}

export async function getStaticProps() {
  const markets = ["Rakuten", "Yahoo"];
  const marketData: Record<string, any[]> = {};

  for (const market of markets) {
    const products = await getAllProducts({
      pageSize: "8",
      pageIndex: "1",
      market,
    });
    marketData[market] = products.Data;
  }

  return {
    props: { marketData },
    revalidate: 120,
  };
}

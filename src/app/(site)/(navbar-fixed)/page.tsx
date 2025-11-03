import Hero from "@/components/Home/Hero";
import MainSearchInput from "@/components/Home/MainSearchInput";
import Market from "@/components/Home/Market";
import Promotion from "@/components/Home/Promotion";
import ScrollToProducts from "@/components/Home/ScrollToProducts";
import FCMNotificationToast from "@/components/Notification/FCMNotificationToast";
import { getAllProducts } from "@/lib/api/products";

export const metadata = {
  title: "Home | Pakku",
  description:
    "Shop authentic Japanese products easily with Pakku — your gateway to Mercari, Rakuten, Yahoo Shopping, and more, anywhere in the world.",
};

export const revalidate = 120; // ISR: rebuild static HTML every 2 minutes

async function getMarketProducts(market: string) {
  try {
    const res = await getAllProducts({
      pageSize: "8",
      pageIndex: "1",
      market,
    });

    // validate structure safely
    const data = res?.Data || [];
    if (!Array.isArray(data)) throw new Error("Invalid response structure");
    return data;
  } catch (err) {
    console.error(`❌ Failed to fetch ${market} products:`, err);
    return []; // safe fallback — empty product list
  }
}

export default async function HomePage() {
  const markets = ["Rakuten", "Yahoo"];

  const data = await Promise.all(
    markets.map(async (market) => ({
      name: market,
      products: await getMarketProducts(market),
    }))
  );

  return (
    <main>
      <div className="min-h-screen">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
          <div className="max-w-[1150px] px-6 py-12 mx-auto">
            <Hero />
            <MainSearchInput />
            <FCMNotificationToast />
            <ScrollToProducts />
          </div>
        </div>

        {/* Markets Section */}
        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
          <div className="max-w-[1150px] px-6 py-12 mx-auto space-y-16">
            {data.map((m) => (
              <Market key={m.name} market={m.name} products={m.products} />
            ))}
          </div>
        </div>

        {/* Promotions */}
        <Promotion />
      </div>
    </main>
  );
}

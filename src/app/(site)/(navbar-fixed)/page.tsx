import Hero from "@/components/Home/Hero";
import MainSearchInput from "@/components/Home/MainSearchInput";
import Market from "@/components/Home/Market";
import MarketGridFallback from "@/components/Home/Market/MarketGridFallback";
import Promotion from "@/components/Home/Promotion";
import ScrollToProducts from "@/components/Home/ScrollToProducts";
import FCMNotificationToast from "@/components/Notification/FCMNotificationToast";
import Loading from "@/components/UI/Loading";
import { Suspense } from "react";

export const metadata = {
  title: "Home | Pakku",
  description:
    "Shop authentic Japanese products easily with Pakku — your gateway to Mercari, Rakuten, Yahoo Shopping, and more, anywhere in the world.",
};

export const revalidate = 120; // ISR: rebuild static HTML every 2 minutes

export default async function HomePage() {
  const markets = ["Rakuten", "Yahoo"];

  return (
    <main>
      <div className="min-h-screen">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
          <div className="max-w-[1150px] px-6 py-12 mx-auto">
            <Hero />
            <MainSearchInput />
            {/* <FCMNotificationToast /> */}
            <ScrollToProducts />
          </div>
        </div>

        {/* Market Sections with streaming */}
        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
          <div className="max-w-[1150px] px-6 py-12 mx-auto space-y-16">
            {markets.map((market) => (
              <Suspense
                key={market}
                fallback={
                  <div>
                    <div className="flex items-center space-x-3 mb-8">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-xl shadow-lg">
                        🛒
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-cyan-400 pixel-font">
                          Featured from {market}
                        </h2>
                        <p className="text-white/70 text-sm">
                          Handpicked deals and trending items
                        </p>
                      </div>
                    </div>
                    <MarketGridFallback />
                  </div>
                }
              >
                <Market market={market} />
              </Suspense>
            ))}
          </div>
        </div>

        {/* Promotion Section */}
        <div>
          <Promotion />
        </div>
      </div>
    </main>
  );
}

import Hero from "@/components/Home/Hero";
import MainSearchInput from "@/components/Home/MainSearchInput";
import Market from "@/components/Home/Market";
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
                  <div className="flex justify-center items-center py-20">
                    <Loading />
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

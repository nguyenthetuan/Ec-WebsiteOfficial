import Thanks from "@/components/Thanks";
import type { Metadata } from "next";
import { Suspense } from "react";
import Loading from "@/components/UI/Loading";

export const metadata: Metadata = {
  title: "Thank You for Your Order | Pakku",
  description:
    "Your order was placed successfully. You can view your order details and shipping information below.",
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default function ThanksPage() {
  return (
    <main>
      <Suspense fallback={
        <div className="flex items-center justify-center w-full h-[40vh]">
          <Loading />
        </div>
      }>
        <Thanks />
      </Suspense>
    </main>
  );
}

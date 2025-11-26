import React, { Suspense } from "react";
import Checkout from "@/components/Checkout";
import Loading from "@/components/UI/Loading";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Checkout Page | PAKKU",
  description: "This is Checkout Page for PAKKU",
  // other metadata
};

export const dynamic = 'force-dynamic';

export default function CheckoutPage() {
  return (
    <>
      <Suspense fallback={
        <div className="flex items-center justify-center w-full h-[40vh]">
          <Loading />
        </div>
      }>
        <Checkout />
      </Suspense>
    </>
  );
}

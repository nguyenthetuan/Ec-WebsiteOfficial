import React from "react";
import Checkout from "@/components/Checkout";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Checkout Page | PAKKU",
  description: "This is Checkout Page for PAKKU",
  // other metadata
};

export default async function CheckoutPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  return (
    <>
      <Checkout productId={id} />
    </>
  );
}

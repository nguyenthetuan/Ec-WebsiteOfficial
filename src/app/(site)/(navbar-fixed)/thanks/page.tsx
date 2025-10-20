import Thanks from "@/components/Thanks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You for Your Order | Pakku",
  description:
    "Your order was placed successfully. You can view your order details and shipping information below.",
  robots: { index: false, follow: false },
};

export async function ThanksPage() {
  return (
    <main>
      <Thanks />
    </main>
  );
}

export default ThanksPage;

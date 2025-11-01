import FAQ from "@/components/FAQ";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | Pakku",
  description:
    "Find answers to frequently asked questions about Pakku — shipping, payment, eBay integration, and international orders.",
  alternates: {
    canonical: "/faq",
  },
  keywords: [
    "Pakku FAQ",
    "Pakku help",
    "shipping",
    "payment methods",
    "eBay integration",
    "international buyers",
  ],
};

export default function FAQPage() {
  return (
    <main>
      <FAQ />
    </main>
  );
}

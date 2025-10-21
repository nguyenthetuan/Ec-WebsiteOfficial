"use client";

import Link from "next/link";
import { useState } from "react";

const faqs = [
  {
    q: "1. Who can use Pakku?",
    a: "Anyone can use Pakku — from casual buyers to international resellers. Whether you’re shopping from Japan or overseas, Pakku helps you consolidate and ship your orders easily.",
  },
  {
    q: "2. What payment methods are available?",
    a: "We accept major credit cards (Visa, Mastercard, American Express), PayPal, and other international-friendly payment methods. All transactions are processed securely with full buyer protection.",
  },
  {
    q: "3. How does eBay integration work?",
    a: "Pakku allows you to connect your eBay account so that your purchased listings can be automatically imported for storage, consolidation, and international shipping.",
  },
  {
    q: "4. What is Bulk Purchase?",
    a: "Bulk Purchase lets you combine multiple items from different Japanese sellers into one shipment, reducing international shipping costs and customs fees.",
  },
  {
    q: "5. Can I cancel or return an order?",
    a: "Yes, you can cancel or return your order depending on its processing stage and the seller’s policy. Please contact Pakku support for assistance.",
  },
  {
    q: "6. Can I use Pakku from outside Japan?",
    a: "Absolutely! Pakku is designed for global users who want access to Japanese marketplaces and products with international delivery support.",
  },
  {
    q: "7. Is registration required?",
    a: "Yes. You’ll need a free Pakku account to manage your orders, consolidate packages, and track international deliveries.",
  },
  {
    q: "8. Are products authentic?",
    a: "Yes. All products listed on Pakku come from verified Japanese sellers and official marketplaces. We take authenticity seriously to ensure safe transactions.",
  },
  {
    q: "9. How does price comparison work?",
    a: "Our platform compares prices across multiple Japanese marketplaces and sellers to help you find the most cost-effective option available.",
  },
  {
    q: "10. Is Pakku safe for international buyers?",
    a: "Yes, absolutely. Pakku uses encrypted payment gateways and trusted logistics partners to protect buyers and ensure reliable deliveries worldwide.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button className="hover-lift press focus-glow ring-0 mb-8 flex items-center space-x-2 transition-colors text-white/80 hover:text-cyan-400">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-arrow-left w-5 h-5"
        >
          <path d="m12 19-7-7 7-7"></path>
          <path d="M19 12H5"></path>
        </svg>
        <span className="font-medium">Back to Home</span>
      </button>

      <div className="backdrop-blur-sm rounded-2xl p-8 bg-black/30 border border-white/10">
        <h1 className="text-4xl font-bold mb-8 pixel-font text-center text-white">
          Frequently Asked Questions
        </h1>

        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-lg overflow-hidden bg-white/5 border border-white/10"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between transition-colors focus-glow ring-0 hover:bg-white/10"
                >
                  <h3 className="text-lg font-semibold pixel-font text-white">
                    {item.q}
                  </h3>
                  {isOpen ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-chevron-up w-5 h-5 text-cyan-400"
                    >
                      <path d="m18 15-6-6-6 6"></path>
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-chevron-down w-5 h-5 text-cyan-400"
                    >
                      <path d="m6 9 6 6 6-6"></path>
                    </svg>
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-4 border-t border-white/10">
                    <p className="leading-relaxed pt-4 text-white/80">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/about">
            <button className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-8 py-4 rounded-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-all pixel-button mr-4">
              About PAKKU
            </button>
          </Link>
          <Link href="/">
            <button className="hover-lift press focus-glow ring-0 bg-white/10 text-white px-8 py-4 rounded-lg font-bold hover:bg-white/20 transition-all pixel-button">
              Start Shopping
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

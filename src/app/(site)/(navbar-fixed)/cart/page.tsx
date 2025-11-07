// src/app/cart/page.tsx
import Cart from "@/components/Cart";
import { config } from "@/constants/config";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Shopping Cart | Pakku",
  description:
    "View items in your shopping cart. Manage your selections, choose shipping options, and proceed to checkout.",
  openGraph: {
    title: "Your Shopping Cart | Pakku",
    description:
      "Review and manage items in your shopping cart before checkout.",
    type: "website",
    url: "https://pakku.example.com/cart", // change to your real domain
    siteName: "Pakku",
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Shopping Cart | Pakku",
    description: "Review and manage items in your shopping cart.",
  },
  robots: {
    index: false, // prevent search engines from indexing user carts
    follow: false,
  },
};

export default async function CartPage() {
  const userId = (await config()).USER_ID;
  return <Cart userId={userId} />;
}

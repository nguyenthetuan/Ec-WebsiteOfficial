import Wishlist from "@/components/Wishlist";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Wishlist | Pakku Account",
  description: "View and manage your wishlist in your Pakku account.",
  robots: { index: false, follow: false },
};

export default function WishlistPage() {
  return (
    <main>
      <Wishlist />
    </main>
  );
}

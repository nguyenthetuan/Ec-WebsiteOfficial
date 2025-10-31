import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | Pakku",
  description:
    "Shop authentic Japanese products easily with Pakku — your gateway to Mercari, Rakuten, Yahoo Shopping, and more, anywhere in the world.",
  // other metadata
};

export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}

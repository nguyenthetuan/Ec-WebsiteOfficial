import About from "@/components/About";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Pakku",
  description:
    "Learn more about Pakku — a global platform that connects buyers with Japanese marketplaces, offering secure international shopping, consolidation, and delivery services.",
  alternates: {
    canonical: "/about",
  },
  keywords: [
    "Pakku",
    "about Pakku",
    "Japanese shopping service",
    "international shipping",
    "buy from Japan",
  ],
};

const AboutPage = () => {
  return (
    <main>
      <About />
    </main>
  );
};

export default AboutPage;

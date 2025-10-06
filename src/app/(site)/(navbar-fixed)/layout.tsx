"use client";

import ScrollToTop from "@/components/Common/ScrollToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
        {children}
      </main>
      <ScrollToTop />
      <Footer />
    </div>
  );
}

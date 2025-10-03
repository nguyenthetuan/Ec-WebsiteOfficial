"use client";

import ScrollToTop from "@/components/Common/ScrollToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <div className="mt-[150px] lg:mt-[92px]">{children}</div>
      <ScrollToTop />
    </>
  );
}

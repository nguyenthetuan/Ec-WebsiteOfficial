import SearchTabs from "@/components/ProductSearch/SearchTabs";
import { Suspense } from "react";

export default function Layout({ children }) {
  return (
    <>
      <Suspense fallback={
        <div className="relative z-10 bg-black/40 backdrop-blur-sm border-b border-cyan-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="h-20"></div>
          </div>
        </div>
      }>
        <SearchTabs />
      </Suspense>
      {children}
    </>
  );
}

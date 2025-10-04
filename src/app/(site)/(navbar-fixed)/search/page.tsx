import React from "react";
import ProductSearch from "@/components/ProductSearch";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Shop Page | NextCommerce Nextjs E-commerce template",
  description: "This is Shop Page for NextCommerce Template",
  // other metadata
};

const ProductSearchPage = () => {
  return (
    <main>
      <ProductSearch />
    </main>
  );
};

export default ProductSearchPage;

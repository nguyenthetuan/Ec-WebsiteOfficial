import Oders from "@/components/Account/Oders";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Page | NextCommerce Nextjs E-commerce template",
  description: "This is Contact Page for NextCommerce Template",
  // other metadata
};

const OdersPage = () => {
  return (
    <main>
      <Oders />
    </main>
  );
};

export default OdersPage;

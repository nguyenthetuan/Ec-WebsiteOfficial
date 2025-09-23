import MyAccount from "@/components/MyAccount";
import React from "react";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "My Account | NextCommerce Nextjs E-commerce template",
  description: "This is My Account page for NextCommerce Template",
  // other metadata
};

const MyAccountPage = () => {
  return (
    <main>
      <p className="text-dark">
        Hello Annie (not Annie?
        <a href="#" className="text-red ease-out duration-200 hover:underline">
          Log Out
        </a>
        )
      </p>

      <p className="text-custom-sm mt-4">
        From your account dashboard you can view your recent orders, manage your
        shipping and billing addresses, and edit your password and account
        details.
      </p>
    </main>
  );
};

export default MyAccountPage;

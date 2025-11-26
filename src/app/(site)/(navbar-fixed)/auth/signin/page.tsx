import Signin from "@/components/Auth/Signin";
import React, { Suspense } from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | Pakku",
  description:
    "Log in to your Pakku account to track orders, manage your cart, and continue shopping Japanese products with worldwide shipping.",
  openGraph: {
    title: "Sign In | Pakku",
    description:
      "Access your Pakku account to manage your shopping experience securely.",
  },
  robots: { index: false },
};

export const dynamic = 'force-dynamic';

const SigninPage = () => {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <Signin />
      </Suspense>
    </main>
  );
};

export default SigninPage;

import Signin from "@/components/Auth/Signin";
import React from "react";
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

const SigninPage = () => {
  return (
    <main>
      <Signin />
    </main>
  );
};

export default SigninPage;

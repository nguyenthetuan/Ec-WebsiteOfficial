import Signin from "@/components/Auth/Signin";
import React, { Suspense } from "react";
import { Metadata } from "next";
import Signup from "@/components/Auth/Signup";

export const metadata: Metadata = {
  title: "Create Account | Pakku",
  description:
    "Sign up for a Pakku account to shop exclusive Japanese products, track your orders, and enjoy worldwide shipping with ease.",
  openGraph: {
    title: "Register New Account | Pakku",
    description:
      "Join Pakku today to explore authentic Japanese products and manage your shopping experience effortlessly.",
  },
  robots: { index: false },
};

export const dynamic = 'force-dynamic';

const SigninPage = () => {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <Signup />
      </Suspense>
    </main>
  );
};

export default SigninPage;

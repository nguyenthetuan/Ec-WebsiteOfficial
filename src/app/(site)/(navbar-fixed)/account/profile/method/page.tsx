import AuthenticationMethod from "@/components/Account/Profile/AuthenticationMethod";
import { Metadata } from "next";
import { Suspense } from "react";
import Loading from "@/components/UI/Loading";
export const metadata: Metadata = {
  title: "Contact Page | NextCommerce Nextjs E-commerce template",
  description: "This is Contact Page for NextCommerce Template",
  // other metadata
};

export const dynamic = 'force-dynamic';

const Method = () => {
  return (
    <main>
      <Suspense fallback={
        <div className="flex items-center justify-center w-full h-[40vh]">
          <Loading />
        </div>
      }>
        <AuthenticationMethod />
      </Suspense>
    </main>
  );
};

export default Method;

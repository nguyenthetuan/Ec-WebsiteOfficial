import AuthenticationMethod from "@/components/Account/Profile/AuthenticationMethod";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Page | NextCommerce Nextjs E-commerce template",
  description: "This is Contact Page for NextCommerce Template",
  // other metadata
};

const Method = () => {
  return (
    <main>
      <AuthenticationMethod />
    </main>
  );
};

export default Method;

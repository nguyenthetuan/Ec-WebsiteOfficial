import Profile from "@/components/Account/Profile";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Page | NextCommerce Nextjs E-commerce template",
  description: "This is Contact Page for NextCommerce Template",
  // other metadata
};

const ProfilePage = () => {
  return (
    <main>
      <Profile />
    </main>
  );
};

export default ProfilePage;

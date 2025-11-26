import ShippingNotifications from "@/components/Notifications/ShippingNotifications";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Notifications | Pakku",
  description:
    "View all your shipping updates and tracking information for your orders.",
  robots: { index: false, follow: false },
};

export default async function ShippingNotificationsPage() {
  return (
    <main>
      <ShippingNotifications />
    </main>
  );
}


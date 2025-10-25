"use client";

import { PayPalScriptProvider } from "@paypal/react-paypal-js";

interface PayPalProviderProps {
  children: React.ReactNode;
}

export default function PayPalProvider({ children }: PayPalProviderProps) {
  const initialOptions = {
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "AadR7dGydyu9UwWnjrvDaxvjzaAiuwySp2xKghSyP2diuyvraBBYPjg8PUJrcl25gesnxxG3Z0fPzJGr",
    currency: "USD",
    intent: "capture",
    components: "buttons",
    enableFunding: "paypal",
    disableFunding: "card,credit,venmo",
    dataSdkIntegrationSource: "integrationbuilder_ac"
  };

  return (
    <PayPalScriptProvider options={initialOptions}>
      {children}
    </PayPalScriptProvider>
  );
}

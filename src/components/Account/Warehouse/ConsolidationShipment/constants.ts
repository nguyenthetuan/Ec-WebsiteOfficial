export const BOX_WEIGHT = 0.2;

export const DEFAULT_JPY_TO_USD_RATE = parseFloat(
  process.env.NEXT_PUBLIC_JPY_TO_USD_RATE ?? "0.0068"
);

export const paymentOptions = [
  {
    key: "COD",
    icon: "💵",
    title: "Cash on Delivery",
    description: "Pay when you receive",
  },
  {
    key: "CreditCard",
    icon: "💳",
    title: "Credit Card",
    description: "Visa / MasterCard / Amex",
  },
  {
    key: "Paypal",
    icon: "🏦",
    title: "Paypal",
    description: "Paypal online payment",
  },
];


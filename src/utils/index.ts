// utils/marketUtils.js

export function getMarketStyle(market) {
  console.log(market);
  switch (market) {
    case "Rakuten":
      return {
        color: "bg-gradient-to-r from-pink-200 to-white",
        icon: "/images/markets/rakuten.svg",
      };
    case "Yahoo":
      return {
        color: "bg-gradient-to-r from-purple-200 to-white",
        icon: "/images/markets/yahoo.svg",
      };
    case "amazon":
      return {
        color: "bg-gradient-to-r from-yellow-400 to-orange-500",
        icon: "📦",
      };
    case "ebay":
      return {
        color: "bg-gradient-to-r from-blue-500 to-green-500",
        icon: "🛍️",
      };
    case "etsy":
      return {
        color: "bg-gradient-to-r from-orange-500 to-red-400",
        icon: "🎨",
      };
    default:
      return {
        color: "bg-gradient-to-r from-gray-500 to-gray-700",
        icon: "🏬", // fallback
      };
  }
}

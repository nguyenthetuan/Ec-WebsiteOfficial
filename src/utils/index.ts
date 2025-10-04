// utils/marketUtils.js

export function getMarketStyle(market) {
  console.log(market);
  switch (market.toLowerCase()) {
    case "Rakuten":
      return {
        color: "bg-gradient-to-r from-red-500 to-pink-500",
        icon: "rakuten.svg",
      };
    case "Yahoo":
      return {
        color: "bg-gradient-to-r from-purple-500 to-purple-700",
        icon: "yahoo.svg",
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

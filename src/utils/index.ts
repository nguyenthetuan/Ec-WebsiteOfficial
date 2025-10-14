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

export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return `${day}/${month}/${year}, ${hours}:${minutes}:${seconds} ${ampm}`;
}

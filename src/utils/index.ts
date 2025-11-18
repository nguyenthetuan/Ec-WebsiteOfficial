// utils/marketUtils.js
export function getCountryCode(countryName: string) {
  if (!countryName) return "";

  const countries = {
    Japan: "JP",
    Vietnam: "VN",
    "United States": "US",
    USA: "US",
    "United Kingdom": "GB",
    UK: "GB",
    France: "FR",
    Germany: "DE",
    Canada: "CA",
    Australia: "AU",
    China: "CN",
    India: "IN",
    Thailand: "TH",
    Singapore: "SG",
    Malaysia: "MY",
    Indonesia: "ID",
    Philippines: "PH",
    Korea: "KR",
    "South Korea": "KR",
    "North Korea": "KP",
    Italy: "IT",
    Spain: "ES",
    Brazil: "BR",
    Mexico: "MX",
  };

  const normalized = countryName.trim().toLowerCase();
  const found = Object.entries(countries).find(
    ([name]) => name.toLowerCase() === normalized
  );

  return found ? found[1] : "";
}

export function getMarketStyle(market) {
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
    case "eBay":
      return {
        color: "bg-gradient-to-r from-blue-500 to-white",
        icon: "/images/markets/ebay.svg",
      };
    // case "amazon":
    //   return {
    //     color: "bg-gradient-to-r from-yellow-400 to-orange-500",
    //     icon: "📦",
    //   };

    // case "etsy":
    //   return {
    //     color: "bg-gradient-to-r from-orange-500 to-red-400",
    //     icon: "🎨",
    //   };
    // default:
    //   return {
    //     color: "bg-gradient-to-r from-gray-500 to-gray-700",
    //     icon: "🏬", // fallback
    //   };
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

export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function generateSlug(productName) {
  if (!productName) return "";

  // Step 1: Remove tags like [Free Shipping], [Hot Sale], etc.
  let cleaned = productName.replace(/\[.*?\]/g, "").trim();

  // Step 2: Normalize
  cleaned = cleaned
    .toLowerCase()
    // Replace all non-alphanumeric characters (except spaces) with nothing
    .replace(/[^a-z0-9\s-]/g, "")
    // Replace multiple spaces or hyphens with a single space
    .replace(/[\s_-]+/g, " ")
    // Trim leading/trailing spaces
    .trim();

  // Step 3: Replace spaces with hyphens
  let slug = cleaned.replace(/\s+/g, "-");

  // Step 4: Limit to 80 characters (for SEO & readability)
  if (slug.length > 80) slug = slug.slice(0, 80).replace(/-+$/, "");

  // Step 5: Ensure no double hyphens and remove trailing hyphen
  slug = slug.replace(/--+/g, "-").replace(/-$/, "");

  return slug;
}

export function formatStatus(text) {
  return text
    .split("_") // split by underscores
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // capitalize each word
    .join(" "); // join with spaces
}

export function formatDHLDateTime(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}T10:00:00GMT+09:00`;
}
export function appendSearchParams(
  url: URL,
  params: Record<string, string | number | boolean | undefined>
): void {
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, String(value));
    }
  });
}

export function getPlannedShippingDate(daysAhead = 5) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);

  // Get timezone offset in minutes (e.g. +420 for GMT+7)
  const offsetMinutes = date.getTimezoneOffset();
  const offsetHours = Math.abs(Math.floor(offsetMinutes / 60));
  const offsetSign = offsetMinutes > 0 ? "-" : "+";
  const offsetStr = `GMT${offsetSign}${String(offsetHours).padStart(
    2,
    "0"
  )}:00`;

  // Format date (YYYY-MM-DDTHH:mm:ss)
  const isoString = date.toISOString().split(".")[0]; // remove milliseconds
  return `${isoString}${offsetStr}`;
}

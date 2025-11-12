// import { useState } from "react";

// interface DHLRate {
//   productCode: string;
//   productName: string;
//   localProductCode?: string;
//   totalPrice?: {
//     priceCurrency: string;
//     price: number;
//   }[];
//   deliveryTime?: string;
//   pickupCutoffTime?: string;
//   networkTypeCode?: string;
//   deliveryCapabilities?: {
//     estimatedDeliveryDateAndTime?: string;
//     totalTransitDays?: number;
//     deliveryTypeCode?: string;
//   };
// }

// interface FetchRateParams {
//   originPostalCode: string;
//   originCityName?: string;
//   destinationPostalCode: string;
//   destinationCityName?: string;
//   destinationCountryCode: string;
//   weight: number;
//   dimensions: { length: number; width: number; height: number };
//   plannedShippingDate?: string;
// }

// export function useShippingRates() {
//   const [rates, setRates] = useState<DHLRate[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const fetchRates = async ({
//     originPostalCode,
//     originCityName,
//     destinationPostalCode,
//     destinationCityName,
//     destinationCountryCode,
//     weight,
//     dimensions,
//     plannedShippingDate,
//   }: FetchRateParams) => {
//     try {
//       setLoading(true);
//       setError(null);

//       const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
//       if (!baseUrl) {
//         throw new Error("Missing NEXT_PUBLIC_BASE_URL");
//       }

//       const countryCode = mapCountryCode(destinationCountryCode);

//       const params = new URLSearchParams({
//         originPostalCode,
//         destinationPostalCode,
//         destinationCountryCode: countryCode,
//         weight: weight.toString(),
//         length: dimensions.length.toString(),
//         width: dimensions.width.toString(),
//         height: dimensions.height.toString(),
//         plannedShippingDate:
//           plannedShippingDate || new Date().toISOString().split("T")[0],
//       });

//       if (originCityName) params.append("originCityName", originCityName);
//       if (destinationCityName) params.append("destinationCityName", destinationCityName);

//       const res = await fetch(`${baseUrl}/api/DHL/rates?${params.toString()}`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });

//       const data = await res.json();

//       if (!res.ok || data.Success === false) {
//         throw new Error(data.Message || data.error || `HTTP ${res.status}`);
//       }

//       const payload = data.Data || {};
//       setRates(payload.products || payload.rateResponse || []);
//     } catch (err: any) {
//       setError(err.message || "Failed to fetch rates");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { rates, loading, error, fetchRates };
// }

// function mapCountryCode(country: string): string {
//   const normalized = (country || "").toLowerCase();
//   switch (normalized) {
//     case "united states":
//     case "us":
//     case "usa":
//       return "US";
//     case "japan":
//     case "jp":
//       return "JP";
//     case "australia":
//     case "au":
//       return "AU";
//     case "vietnam":
//     case "vn":
//       return "VN";
//     case "china":
//     case "cn":
//       return "CN";
//     case "south korea":
//     case "korea":
//     case "kr":
//       return "KR";
//     default:
//       return country?.length === 2 ? country.toUpperCase() : "US";
//   }
// }

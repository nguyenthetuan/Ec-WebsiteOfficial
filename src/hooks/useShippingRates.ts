import { useState } from "react";

interface DHLRate {
  productCode: string;
  productName: string;
  localProductCode?: string;
  totalPrice?: {
    priceCurrency: string;
    price: number;
  }[];
  deliveryTime?: string;
  pickupCutoffTime?: string;
  networkTypeCode?: string;
  deliveryCapabilities?: {
    estimatedDeliveryDateAndTime?: string;
    totalTransitDays?: number;
    deliveryTypeCode?: string;
  };
}

interface FetchRateParams {
  originPostalCode: string;
  originCityName?: string;
  destinationPostalCode: string;
  destinationCityName?: string;
  destinationCountryCode: string;
  weight: number;
  dimensions: { length: number; width: number; height: number };
  plannedShippingDate?: string;
}

export function useShippingRates() {
  const [rates, setRates] = useState<DHLRate[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRates = async ({
    originPostalCode,
    originCityName,
    destinationPostalCode,
    destinationCityName,
    destinationCountryCode,
    weight,
    dimensions,
    plannedShippingDate,
  }: FetchRateParams) => {
    try {
      setLoading(true);
      setError(null);
      // call api qua nextjs api route

      const url = new URL("/api/dhl/rates", window.location.origin);
      url.searchParams.append("originPostalCode", originPostalCode);
      if (originCityName) url.searchParams.append("originCityName", originCityName);
      url.searchParams.append("destinationPostalCode", destinationPostalCode);
      if (destinationCityName) url.searchParams.append("destinationCityName", destinationCityName);
      url.searchParams.append("destinationCountryCode", destinationCountryCode);
      url.searchParams.append("weight", weight.toString());
      url.searchParams.append("length", dimensions.length.toString());
      url.searchParams.append("width", dimensions.width.toString());
      url.searchParams.append("height", dimensions.height.toString());
      url.searchParams.append("plannedShippingDate", plannedShippingDate || new Date().toISOString().split("T")[0]);

      const res = await fetch(url.toString(), {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || `HTTP ${res.status}`);
      }

      const data = await res.json();
      setRates(data.products || []);
    } catch (err: any) {
      setError(err.message || "Failed to fetch rates");
    } finally {
      setLoading(false);
    }
  };

  return { rates, loading, error, fetchRates };
}

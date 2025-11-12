"use client";

import { useEffect, useState } from "react";
import RateTable from "./RateTable";
import type { Location } from "@/types/location";
import axios from "axios";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { getCountryCode } from "@/utils";
import { getDHLDetails } from "@/lib/api/products";

type ShippingEstimatorProps = {
  onClose: () => void;
  productId?: number;
  initialCountry?: string;
  initialZip?: string;
  onApply?: (data: {
    weight: number;
    length: number;
    width: number;
    height: number;
    rates: any[];
    selectedRate?: any;
  }) => void;
};

interface RateData {
  shippingAddress: {
    postalCode: string;
    countryCode: string;
    cityName: string;
  };
  productInfo: {
    weight: number;
    dimensions: {
      length: number;
      width: number;
      height: number;
    };
  };
}


// console.log("productId", ShippingEstimatorProps.productId);


const fetcher = (url: string) => axios.get(url).then((res) => res.data.data);
const postDHLRates = (url: string, { arg }: { arg: RateData }) =>
  axios.post(url, arg).then((res) => res.data);

export default function ShippingEstimator({
  onClose,
  initialCountry,
  initialZip,
  onApply,
  productId,
}: ShippingEstimatorProps) {
  const [activeTab, setActiveTab] = useState<"estimator" | "rateTable">(
    "estimator"
  );

  const [active, setActive] = useState("");
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocationId, setSelectedLocationId] = useState("");
  const [rates, setRates] = useState<any[]>([]);
  const [ratesLoading, setRatesLoading] = useState(false);
  const [ratesError, setRatesError] = useState<string | null>(null);
  const [selectedRate, setSelectedRate] = useState<any>(null);

  // useEffect(() => {
  //   const loadProductDhl = async () => {
  //     if (!productId) return;
  //     const data: any = await getDHLDetails(String(productId));

    
  //     const detail = (data && (data.Data?.Data || data.Data || data)) || null;
  //     console.log(detail);
  //     if (detail) {
  //       setProductDhl({
  //         Weight: detail.Weight ,
  //         Length: detail.Length ,
  //         Width: detail.Width ,
  //         Height: detail.Height,
  //       });
  //     } else {
  //       setProductDhl(null);
  //     }
  //   };
  //   loadProductDhl();
  // }, [productId]);

  const [productDhl, setProductDhl] = useState({
    Weight: 1,
    Length: 1,
    Width: 1,
    Height: 1,
  });

  const { data: locData, isLoading: locDataIsLoading } = useSWR(
    "/api/location/by-user",
    fetcher
  );
  const {data: dhlData, isLoading: dhlDataIsLoading} = useSWR(
    `/api/product/dhl-detail?id=${productId}`,
    fetcher
  );
  // const cannang = async () => {
  //   const data = await getDHLDetails(String(productDhl?.ID));
  //   const detail = (data && (data.Data?.Data || data.Data || data)) || null;
  //   console.log(detail);
  //   if (detail) {
  //     setProductDhl(detail);
  //   }
  // }

  const { trigger } = useSWRMutation("/api/dhl/rates", postDHLRates);

  useEffect(() => {
    if (!locData) return;
    const sorted = [...locData].sort(
      (a, b) => (b.IsDefault === true ? 1 : 0) - (a.IsDefault === true ? 1 : 0)
    );
    setLocations(sorted);

    // auto-select default location
    const defaultLoc = sorted.find((l) => l.IsDefault) || sorted[0];
    if (defaultLoc) setSelectedLocationId(String(defaultLoc.ID));
  }, [locData]);
  console.log("DATA: ", productDhl.Data);

  // Trigger DHL rate calculation when product or selected location changes
  useEffect(() => {
    const fetchRates = async () => {
      if (!productDhl || !locations.length || !selectedLocationId) return;

      const dest = locations.find((l) => String(l.ID) === selectedLocationId);

      if (!dest?.PostalCode || !dest?.Country) return;

      setRatesLoading(true);
      setRatesError(null);

      try {
        const data = await trigger({
          shippingAddress: {
            cityName: dest.City || "",
            postalCode: dest.PostalCode,
            countryCode: getCountryCode(dest.Country),
          },
          productInfo: {
            weight: Number(productDhl.Data.Weight),
            dimensions: {
              length: Number(productDhl.Data.Length),
              width: Number(productDhl.Data.Width),
              height: Number(productDhl.Data.Height),
            },
          },
        });
        setRates(data);
      } catch (err) {
        setRatesError("Failed to fetch DHL shipping rates.");
      } finally {
        setRatesLoading(false);
      }
    };

    fetchRates();
  }, [productDhl, selectedLocationId, locations]);

  useEffect(() => {
    if (dhlData) {
      setProductDhl(dhlData);
    }
  }, [dhlData]);

  return (
    <div className="w-full max-w-3xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex space-x-4">
          <button
            onClick={() => setActiveTab("estimator")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === "estimator"
                ? "bg-cyan-500 text-black"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
          >
            Shipping Cost Estimator
          </button>
          <button
            onClick={() => setActiveTab("rateTable")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === "rateTable"
                ? "bg-cyan-500 text-black"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
          >
            Rate Table
          </button>
        </div>
        <button onClick={onClose} className="text-white/60 hover:text-white">
          ✕
        </button>
      </div>

      {/* Content */}
      {activeTab === "rateTable" ? (
        <RateTable
          onSelectRate={(service, price, weight) => {
            console.log("Selected:", service, price, weight);
          }}
        />
      ) : (
        <div className="p-6">
          {/* Location selector */}
          <div className="space-y-2 mb-4">
            <label className="text-white/70 text-sm">
              Select saved address
            </label>
            <select
              className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
              value={selectedLocationId}
              onChange={(e) => setSelectedLocationId(e.target.value)}
            >
              {locDataIsLoading && <option>Loading addresses...</option>}
              {!locDataIsLoading && locations.length === 0 && (
                <option>No addresses found</option>
              )}
              {locations.map((l) => (
                <option key={l.ID} value={String(l.ID)}>
                  {`${l.Address1 || ""}${l.City ? ", " + l.City : ""}${
                    l.Country ? ", " + l.Country : ""
                  }${l.PostalCode ? " (" + l.PostalCode + ")" : ""}`}
                </option>
              ))}
            </select>
          </div>

          {/* Rates error/loading */}
          {ratesError && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-red-400 text-sm">{ratesError}</p>
            </div>
          )}
          {ratesLoading && (
            <div className="mt-4 p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-cyan-400"></div>
                <p className="text-sm text-cyan-300">
                  Calculating DHL rates...
                </p>
              </div>
            </div>
          )}

          {/* Rate Buttons */}
          <div className="grid md:grid-cols-4 gap-3 mt-4">
            {[
              {
                name: "EMS",
                price: 28.0,
                details: "3–7 days • Tracking ✓",
                isHardcoded: true,
              },
              {
                name: "Air Parcel",
                price: 24.0,
                details: "6–10 days • Tracking ✓",
                isHardcoded: true,
              },
              {
                name: "Surface Mail",
                price: 17.0,
                details: "1–3 months • Tracking ✓",
                isHardcoded: true,
              },
              {
                name: "DHL",
                price: rates.totalPrice?.[0]?.price || 57.0,
                details: rates.deliveryCapabilities?.totalTransitDays
                  ? `${rates.deliveryCapabilities.totalTransitDays} days • Tracking ✓`
                  : "2–5 days • Tracking ✓",
                isHardcoded: false,
                dhlData: rates[0] || null,
              },
            ].map((service) => {
              const isActive = active === service.name;
              return (
                <button
                  key={service.name}
                  type="button"
                  onClick={() => {
                    setActive(service.name);
                    if (!service.isHardcoded && service.dhlData) {
                      setSelectedRate(service.dhlData);
                    } else {
                      setSelectedRate({
                        productName: service.name,
                        totalPrice: [
                          {
                            priceCurrency: "¥",
                            price: service.price,
                          },
                        ],
                      });
                    }
                  }}
                  className={`text-left p-4 rounded-lg border ${
                    isActive
                      ? "border-cyan-400 bg-cyan-500/10 ring-2 ring-cyan-400/20"
                      : "border-white/20 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex justify-between">
                    <div className="text-white font-bold">{service.name}</div>
                    {isActive && (
                      <span className="text-xs text-cyan-400">✓ Selected</span>
                    )}
                  </div>
                  <div className="text-cyan-400 text-xl font-extrabold mt-1">
                    ¥{service.price.toFixed(2).toLocaleString()}
                  </div>
                  <div className="text-white/60 text-sm">{service.details}</div>
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="border-t border-white/10 pt-4 flex items-center justify-between mt-4">
            <div className="text-white/80">
              Cheapest →{" "}
              <span className="font-semibold text-cyan-400">
                {rates.length > 0 && rates[0]?.totalPrice?.[0]?.price < 17
                  ? "DHL"
                  : "SURFACE"}
              </span>
            </div>
            <button
              type="button"
              disabled={!selectedRate}
              className="px-4 py-2 rounded bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => {
                if (onApply && productDhl) {
                  onApply({
                    weight: +productDhl.Weight,
                    length: +productDhl.Length,
                    width: +productDhl.Width,
                    height: +productDhl.Height,
                    rates,
                    selectedRate,
                  });
                }
                onClose();
              }}
            >
              Select Service
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

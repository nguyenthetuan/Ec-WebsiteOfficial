"use client";

import { useEffect, useMemo, useState } from "react";
import RateTable from "./RateTable";
import type { Location } from "@/types/location";
import axios from "axios";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { getCountryCode } from "@/utils";
import Loading from "../UI/Loading";

import fx from "money";
import Link from "next/link";

type ShippingEstimatorProps = {
  onClose: () => void;
  onSelectLocation: (loc: Location) => void;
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
  DestinationPostalCode: string;
  DestinationCityName: string;
  DestinationCountryCode: string;
  Weight: number;
  Length: number;
  Width: number;
  Height: number;
  ProductCode: string;
}

// console.log("productId", ShippingEstimatorProps.productId);

const fetcher = (url: string) => axios.get(url).then((res) => res.data.data);
const postDHLRates = (url: string, { arg }: { arg: RateData }) =>
  axios.post(url, arg).then((res) => res.data);

export default function ShippingEstimator({
  onClose,
  onSelectLocation,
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
  const [ratesError, setRatesError] = useState<string | null>(null);
  const [selectedRate, setSelectedRate] = useState<any>(null);

  const [productDhl, setProductDhl] = useState<{
    Weight: number;
    Length: number;
    Width: number;
    Height: number;
  } | null>(null);

  const { data: locData, isLoading: locDataIsLoading } = useSWR(
    "/api/location/by-user",
    fetcher
  );

  const { data: dhlDetail, isLoading: dhlDetailIsLoading } = useSWR(
    productId ? `/api/product/dhl-detail?id=${productId}` : null,
    fetcher
  );

  const { trigger, isMutating } = useSWRMutation(
    "/api/dhl/rates",
    postDHLRates
  );

  useEffect(() => {
    if (!locData) return;
    const sorted = [...locData].sort(
      (a, b) => (b.IsDefault === true ? 1 : 0) - (a.IsDefault === true ? 1 : 0)
    );
    setLocations(sorted);

    const defaultLoc = sorted.find((l) => l.IsDefault) || sorted[0];
    if (defaultLoc) setSelectedLocationId(String(defaultLoc.ID));
  }, [locData]);

  useEffect(() => {
    const selectedLocation = locations.find(
      (loc) => loc.ID === Number(selectedLocationId)
    );
    onSelectLocation(selectedLocation);
  }, [selectedLocationId, locations, onSelectLocation]);

  useEffect(() => {
    if (!dhlDetail) {
      return;
    }

    const data = dhlDetail.Data || dhlDetail;

    if (
      data &&
      data.Weight !== undefined &&
      data.Length !== undefined &&
      data.Width !== undefined &&
      data.Height !== undefined
    ) {
      setProductDhl({
        Weight: data.Weight,
        Length: data.Length,
        Width: data.Width,
        Height: data.Height,
      });
    }
  }, [dhlDetail]);

  useEffect(() => {
    const fetchRates = async () => {
      const dest = locations.find((l) => String(l.ID) === selectedLocationId);
      if (!dest || !selectedLocationId || !productDhl) {
        return;
      }

      try {
        const ratesData = await trigger({
          DestinationPostalCode: dest.PostalCode,
          DestinationCountryCode: getCountryCode(dest.Country),
          DestinationCityName: dest.City,
          Weight: productDhl.Weight,
          Length: productDhl.Length,
          Width: productDhl.Width,
          Height: productDhl.Height,
          ProductCode: "P",
        });
        setRates(ratesData[0] || ratesData);
      } catch (error: any) {
        setRatesError("Error while getting estimated shipping cost.");
      }
    };

    if (selectedLocationId && locations.length > 0 && productDhl) {
      fetchRates();
    }
  }, [selectedLocationId, locations, productDhl, trigger]);

  useEffect(() => {
    fx.base = "USD";
    fx.rates = {
      USD: 1,
      JPY: 157.32,
    };
  }, []);

  const dhlPriceUSD = useMemo(() => {
    try {
      const rateData = Array.isArray(rates) ? rates[0] : rates;
      const jpyPrice = (rateData as any)?.totalPrice?.[0]?.price;

      // Nếu chưa có giá hoặc không phải số, coi như 0 (chưa sẵn sàng)
      const numericPrice = Number(jpyPrice);
      if (!Number.isFinite(numericPrice) || numericPrice <= 0) return 0;

      if (!fx.rates || !fx.rates.JPY) return 0;

      const usd = fx.convert(numericPrice, { from: "JPY", to: "USD" });
      return Number.isFinite(usd) ? usd : 0;
    } catch (err) {
      console.warn("FX conversion failed:", err);
      return 0;
    }
  }, [rates]);

  return (
    <div className="w-full max-w-3xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl mx-auto my-4 sm:my-6 overflow-hidden">
      {/* Header */}
      <div className="flex sm:items-center justify-between px-4 sm:px-6 py-4 border-b border-white/10 gap-3 sm:gap-0">
        <div className="flex space-x-2 sm:space-x-4">
          <button
            onClick={() => setActiveTab("estimator")}
            className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all text-sm sm:text-base ${
              activeTab === "estimator"
                ? "bg-cyan-500 text-black"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
          >
            Shipping Estimator
          </button>
          <button
            onClick={() => setActiveTab("rateTable")}
            className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all text-sm sm:text-base ${
              activeTab === "rateTable"
                ? "bg-cyan-500 text-black"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
          >
            Rate Table
          </button>
        </div>
        <button
          onClick={onClose}
          className="text-white/60 hover:text-white text-xl sm:text-2xl"
        >
          ✕
        </button>
      </div>

      {/* Content */}
      {activeTab === "rateTable" ? (
        <RateTable
          onSelectRate={(service, price, weight) =>
            console.log("Selected:", service, price, weight)
          }
        />
      ) : (
        <div className="p-4 sm:p-6 space-y-4">
          {/* Address */}
          <div>
            <label className="text-white/70 text-sm mb-2 flex justify-between">
              Select saved address
              <Link href="/account/profile">
                <span className="ms-2 underline hover:text-white">
                  Add new shipping address
                </span>
              </Link>
            </label>
            <select
              className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white text-sm sm:text-base"
              value={selectedLocationId}
              onChange={(e) => setSelectedLocationId(e.target.value)}
            >
              {locDataIsLoading && <option>Loading...</option>}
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

          {/* Error */}
          {ratesError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-400">
              {ratesError}
            </div>
          )}

          {/* Rates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-2">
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
                price: dhlPriceUSD,
                details: (() => {
                  const rateData = Array.isArray(rates) ? rates[0] : rates;
                  const transitDays = (rateData as any)?.deliveryCapabilities
                    ?.totalTransitDays;
                  return transitDays
                    ? `${transitDays} days • Tracking ✓`
                    : "2–5 days • Tracking ✓";
                })(),
                isHardcoded: false,
                dhlData: Array.isArray(rates) ? rates[0] : rates,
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
                            priceCurrency: "$",
                            price: service.price,
                          },
                        ],
                      });
                    }
                  }}
                  className={`text-left p-3 sm:p-4 rounded-lg border transition-all ${
                    isActive
                      ? "border-cyan-400 bg-cyan-500/10 ring-2 ring-cyan-400/20"
                      : "border-white/20 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="text-white font-semibold text-sm sm:text-base">
                      {service.name}
                    </div>
                    {isActive && (
                      <span className="text-xs text-cyan-400">✓</span>
                    )}
                  </div>
                  <div className="text-cyan-400 text-lg sm:text-xl font-extrabold mt-1 flex items-center space-x-2">
                    $
                    {isMutating ? (
                      <Loading height={18} width={40} />
                    ) : (
                      service.price.toFixed(2).toLocaleString()
                    )}
                  </div>
                  <div className="text-white/60 text-xs sm:text-sm">
                    {service.details}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="border-t border-white/10 pt-3 sm:pt-4 flex flex-col sm:flex-row items-center sm:justify-between gap-3">
            <div className="text-white/80 text-sm">
              Cheapest →{" "}
              <span className="font-semibold text-cyan-400">
                {rates?.length > 0 && rates[0]?.totalPrice?.[0]?.price < 17
                  ? "DHL"
                  : "Surface"}
              </span>
            </div>
            <button
              type="button"
              disabled={!selectedRate}
              className="w-full sm:w-auto px-4 py-2 rounded bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => {
                if (onApply && productDhl) {
                  onApply({
                    weight: productDhl.Weight,
                    length: productDhl.Length,
                    width: productDhl.Width,
                    height: productDhl.Height,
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

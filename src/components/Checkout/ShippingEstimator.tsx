"use client";

import { getLocationsByUser } from "@/lib/api/location";
import { getDHLDetails } from "@/lib/api/products";
import { useEffect, useState } from "react";
import RateTable from "./RateTable";
import { useShippingRates } from "@/hooks/useShippingRates";

type ShippingEstimatorProps = {
  onClose: () => void;
  productId?: number;
  initialCountry?: string;
  initialZip?: string;
  onApply?: (data: {
    country: string;
    city: string;
    zip: string;
    weight: number;
    length: number;
    width: number;
    height: number;
    rates: any[];
    selectedRate?: any;
  }) => void;
};

export default function ShippingEstimator({
  onClose,
  productId,
  initialCountry,
  initialZip,
  onApply,
}: ShippingEstimatorProps) {
  const [activeTab, setActiveTab] = useState<"estimator" | "rateTable">(
    "estimator"
  );
  const [country, setCountry] = useState<string>(
    initialCountry || "United States"
  );
  const [zip, setZip] = useState<string>(initialZip || "");
  const [city, setCity] = useState<string>("");
  const [productDhl, setProductDhl] = useState<any>(null);
  const [location, setLocation] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [active, setActive] = useState<string>("");
  const [locations, setLocations] = useState<
    Array<{
      id: number;
      address1: string;
      city: string;
      state: string;
      country: string;
      postalCode: string;
    }>
  >([]);
  const [locationsLoading, setLocationsLoading] = useState<boolean>(false);
  const [selectedLocationId, setSelectedLocationId] = useState<string>("");

  const {
    rates,
    loading: ratesLoading,
    error: ratesError,
    fetchRates,
  } = useShippingRates();
  const [selectedRate, setSelectedRate] = useState<any>(null);

  useEffect(() => {
    const loadProductDhl = async () => {
      if (!productId) return;
      const data: any = await getDHLDetails(String(productId));
      const detail = (data && (data.Data?.Data || data.Data || data)) || null;
      if (detail) {
        setProductDhl({
          Weight: detail.Weight,
          Length: detail.Length,
          Width: detail.Width,
          Height: detail.Height,
        });
      } else {
        setProductDhl(null);
      }
    };
    loadProductDhl();
  }, [productId]);

  useEffect(() => {
    const loadLocations = async () => {
      try {
        setLocationsLoading(true);
        const data = await getLocationsByUser(1);
        const normalized = Array.isArray(data)
          ? (data as any[]).map((l: any) => ({
              id: l.ID ?? l.id,
              address1: l.Address1 ?? l.address1 ?? l.address ?? "",
              city: l.City ?? l.city ?? "",
              state: l.State ?? l.state ?? "",
              country: l.Country ?? l.country ?? "",
              postalCode: l.PostalCode ?? l.postalCode ?? "",
            }))
          : [];
        setLocations(normalized);

        // Auto-select first location if available
        if (normalized.length > 0) {
          const firstLocation = normalized[0];
          setSelectedLocationId(String(firstLocation.id));
          if (firstLocation.postalCode) setZip(firstLocation.postalCode);
          if (firstLocation.city) setCity(firstLocation.city);
          if (firstLocation.country) setCountry(firstLocation.country);
        }
      } catch (e) {
        setError(e?.message || "Failed to load locations");
      } finally {
        setLocationsLoading(false);
      }
    };
    loadLocations();
  }, []);

  useEffect(() => {
    const autoCalculateRates = async () => {
      if (!zip || !country || !productDhl) return;
      if (
        !productDhl.Weight ||
        !productDhl.Length ||
        !productDhl.Width ||
        !productDhl.Height
      )
        return;

      const today = new Date();
      const futureDate = new Date(today);
      futureDate.setDate(today.getDate() + 2);
      const plannedShippingDate = futureDate.toISOString().split("T")[0];

      await fetchRates({
        originPostalCode: "1000001",
        originCityName: "Tokyo",
        destinationPostalCode: zip,
        destinationCityName: city || "",
        destinationCountryCode: country,
        weight: parseFloat(String(productDhl?.Weight || 1)),
        dimensions: {
          length: parseFloat(String(productDhl?.Length || 30)),
          width: parseFloat(String(productDhl?.Width || 20)),
          height: parseFloat(String(productDhl?.Height || 10)),
        },
        plannedShippingDate,
      });
    };

    // Debounce: wait 800ms before calculating when user types
    const timer = setTimeout(() => {
      autoCalculateRates();
    }, 800);

    return () => clearTimeout(timer);
  }, [
    zip,
    country,
    city,
    productDhl?.Weight,
    productDhl?.Length,
    productDhl?.Width,
    productDhl?.Height,
  ]);

  return (
    <div className="w-full max-w-3xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex space-x-4">
          <button
            type="button"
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
            type="button"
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
        <button className="text-white/60 hover:text-white" onClick={onClose}>
          ✕
        </button>
      </div>

      {/* Content */}
      {activeTab === "rateTable" ? (
        <RateTable
          onSelectRate={(service, price, weight) => {
            console.log("Selected:", service, price, weight);
            // You can handle the selected rate here if needed
          }}
        />
      ) : (
        <div className="p-6">
          <div className="space-y-4">
            {error && (
              <div className="p-3 rounded border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
                {error}
              </div>
            )}
            {/* Location Selector */}
            <div className="grid grid-cols-1 gap-2">
              <label className="text-white/70 text-sm">
                Select saved address
              </label>
              <select
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                value={selectedLocationId}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedLocationId(val);
                  const loc = locations.find((l) => String(l.id) === val);
                  if (loc) {
                    // Destination (where to ship)
                    if (loc.postalCode) setZip(loc.postalCode);
                    if (loc.city) setCity(loc.city);
                    if (loc.country) setCountry(loc.country);
                  }
                }}
              >
                {locationsLoading && (
                  <option value="" disabled>
                    Loading addresses...
                  </option>
                )}
                {!locationsLoading && locations.length === 0 && (
                  <option value="" disabled>
                    No addresses found
                  </option>
                )}
                {locations.map((l) => (
                  <option key={l.id} value={String(l.id)}>
                    {`${l.address1 || ""}${l.city ? ", " + l.city : ""}${
                      l.country ? ", " + l.country : ""
                    }${l.postalCode ? " (" + l.postalCode + ")" : ""}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Input Grid */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
              <select
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white col-span-2"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                {/* include the current country if not in defaults to avoid invalid value */}
                {!["United States", "Japan", "Australia"].includes(country) &&
                  country && <option value={country}>{country}</option>}
                <option value="United States">United States</option>
                <option value="Japan">Japan</option>
                <option value="Australia">Australia</option>
              </select>
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="ZIP"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
              />
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="Weight (kg)"
                value={productDhl?.Weight ?? ""}
                onChange={(e) =>
                  setProductDhl((p: any) => ({
                    ...(p || {}),
                    Weight: e.target.value,
                  }))
                }
              />
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="L (cm)"
                value={productDhl?.Length ?? ""}
                onChange={(e) =>
                  setProductDhl((p: any) => ({
                    ...(p || {}),
                    Length: e.target.value,
                  }))
                }
              />
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="W (cm)"
                value={productDhl?.Width ?? ""}
                onChange={(e) =>
                  setProductDhl((p: any) => ({
                    ...(p || {}),
                    Width: e.target.value,
                  }))
                }
              />
              <input
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
                placeholder="H (cm)"
                value={productDhl?.Height ?? ""}
                onChange={(e) =>
                  setProductDhl((p: any) => ({
                    ...(p || {}),
                    Height: e.target.value,
                  }))
                }
              />
            </div>

            {/* Rates Error */}
            {ratesError && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <p className="text-red-400 text-sm">{ratesError}</p>
              </div>
            )}

            {/* Loading indicator when auto-calculating */}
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

            {/* Rate Options - Original Design */}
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
                  price:
                    (rates.length > 0 && rates[0]?.totalPrice?.[0]?.price) ||
                    57.0,
                  details:
                    rates.length > 0 &&
                    rates[0]?.deliveryCapabilities?.totalTransitDays
                      ? `${rates[0].deliveryCapabilities.totalTransitDays} days • Tracking ✓`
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
                        // For hardcoded services, create a mock rate object
                        setSelectedRate({
                          productName: service.name,
                          productCode: service.name.toUpperCase(),
                          totalPrice: [
                            { priceCurrency: "USD", price: service.price },
                          ],
                          deliveryCapabilities: {},
                        });
                      }
                    }}
                    aria-pressed={isActive}
                    className={`text-left p-4 rounded-lg border ${
                      isActive
                        ? "border-cyan-400 bg-cyan-500/10 ring-2 ring-cyan-400/20"
                        : "border-white/20 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="text-white font-bold">{service.name}</div>
                      {isActive && (
                        <span className="text-xs text-cyan-400">
                          ✓ Selected
                        </span>
                      )}
                    </div>
                    <div className="text-cyan-400 text-xl font-extrabold mt-1">
                      ${service.price.toFixed(2)}
                    </div>
                    <div className="text-white/60 text-sm">
                      {service.details}
                    </div>
                    {!service.isHardcoded && ratesLoading && (
                      <div className="text-xs text-white/50 mt-1">
                        Loading...
                      </div>
                    )}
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
                      country,
                      city,
                      zip,
                      weight: parseFloat(String(productDhl.Weight || 0)),
                      length: parseFloat(String(productDhl.Length || 0)),
                      width: parseFloat(String(productDhl.Width || 0)),
                      height: parseFloat(String(productDhl.Height || 0)),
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
        </div>
      )}
    </div>
  );
}

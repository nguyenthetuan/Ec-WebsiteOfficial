"use client";

import { useEffect, useRef, useState } from "react";
import type { AddLocation } from "@/types/location";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import Modal from "@/components/Common/Modal";
import Alert from "@/components/UI/Alert";
import { X } from "lucide-react";
import useSWR, { KeyedMutator } from "swr";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  refetch: KeyedMutator<any>;
}

const postAddress = async (url: string, { arg }: { arg: AddLocation }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

const ShippingAddressForm = ({ isOpen, onClose, refetch }: Props) => {
  const [savedLocation, setSavedLocation] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("user-location");
      if (stored) setSavedLocation(JSON.parse(stored));
    }
  }, []);

  const {
    data: detectedLocation,
    error: detectError,
    isLoading: detectLoading,
  } = useSWR(
    savedLocation === null && isOpen ? "/api/location/detect" : null,
    fetcher,
    {
      shouldRetryOnError: false,
      revalidateOnFocus: false,
    }
  );

  const [formData, setFormData] = useState<AddLocation>({
    Address1: "",
    Address2: "",
    City: "",
    Country: "",
    PostalCode: "",
  });

  const { trigger, isMutating } = useSWRMutation(
    "/api/location/add-new",
    postAddress
  );

  const [errors, setErrors] = useState<
    Partial<Record<keyof AddLocation, string>>
  >({});
  const [alert, setAlert] = useState<{
    severity: "error" | "success";
    message: string;
  } | null>(null);

  const refs = useRef<
    Partial<Record<keyof AddLocation, HTMLInputElement | null>>
  >({});

  // Save detected location once
  useEffect(() => {
    if (detectedLocation && savedLocation === null) {
      const loc = {
        country: detectedLocation.country_name,
        country_code: detectedLocation.country_code,
        city: detectedLocation?.city,
      };
      localStorage.setItem("user-location", JSON.stringify(loc));
      setSavedLocation(loc);
    }
  }, [detectedLocation]);

  // Autofill country
  useEffect(() => {
    if (savedLocation && !formData.Country) {
      setFormData((prev) => ({
        ...prev,
        Country: savedLocation.country,
      }));
    }
  }, [savedLocation]);

  // Reset when closing modal
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        Address1: "",
        Address2: "",
        City: savedLocation?.city,
        Country: savedLocation?.country,
        PostalCode: "",
      });
      setErrors({});
      setAlert(null);
    }
  }, [isOpen]);

  // Auto-hide alert
  useEffect(() => {
    if (alert) {
      const t = setTimeout(() => setAlert(null), 3000);
      return () => clearTimeout(t);
    }
  }, [alert]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors: Partial<Record<keyof AddLocation, string>> = {};

    if (!formData.Address1.trim())
      newErrors.Address1 = "Address line 1 is required.";
    if (!formData.City.trim()) newErrors.City = "City is required.";
    if (!formData.Country.trim()) newErrors.Country = "Country is required.";
    if (!formData.PostalCode.trim())
      newErrors.PostalCode = "Postal code is required.";

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);

    const validation = validateForm();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    try {
      const response = await trigger(formData);
      if (response) {
        setAlert({
          severity: "success",
          message: "Shipping address saved successfully!",
        });
        await refetch();
        setTimeout(() => onClose(), 1000);
      }
    } catch (err) {
      setAlert({
        severity: "error",
        message: "Failed to save shipping address.",
      });
    }
  };

  return (
    <Modal isOpen={isOpen}>
      <div className="w-full max-w-2xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900 border-b border-white/10 flex justify-between items-center px-6 py-4 z-10">
          <h2 className="text-2xl font-bold text-white pixel-font">
            Add New Shipping Address
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <X />
          </button>
        </div>

        <div className="p-6 space-y-6 bg-gray-900">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* ✅ Alert */}
            {alert && (
              <Alert
                severity={alert.severity}
                title={alert.severity === "error" ? "Error" : "Success"}
                variant="outlined"
              >
                {alert.message}
              </Alert>
            )}

            {/* Address 1 */}
            <label className="block text-sm">
              <span
                className={`text-white/80 ${
                  errors.Address1 ? "text-red-400" : ""
                }`}
              >
                Address Line 1 *
              </span>
              <input
                ref={(el) => {
                  refs.current.Address1 = el;
                }}
                type="text"
                name="Address1"
                value={formData.Address1}
                onChange={handleChange}
                className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none bg-black/40 text-white ${
                  errors.Address1
                    ? "border-red-500 focus:border-red-500"
                    : "border-white/20 focus:border-cyan-400"
                }`}
                placeholder="Street Address (state/province, district, etc...)"
              />
              {errors.Address1 && (
                <p className="text-red-400 text-xs mt-1">{errors.Address1}</p>
              )}
            </label>

            {/* Address 2 */}
            <label className="block text-sm text-white/60">
              Address Line 2
              <input
                ref={(el) => {
                  refs.current.Address2 = el;
                }}
                type="text"
                name="Address2"
                value={formData.Address2}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
                placeholder="Apt, suite, unit, etc"
              />
            </label>

            {/* City + State */}

            {/* Postal Code + Country */}
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="block text-sm">
                <span
                  className={`text-white/80 ${
                    errors.Country ? "text-red-400" : ""
                  }`}
                >
                  Country *
                </span>
                <input
                  ref={(el) => {
                    refs.current.Country = el;
                  }}
                  type="text"
                  name="Country"
                  value={formData.Country}
                  className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none bg-black/40 text-white ${
                    errors.Country
                      ? "border-red-500 focus:border-red-500"
                      : "border-white/20 focus:border-cyan-400"
                  }`}
                  placeholder="USA"
                  readOnly
                />
                {errors.Country && (
                  <p className="text-red-400 text-xs mt-1">{errors.Country}</p>
                )}
              </label>
              <label className="block text-sm">
                <span
                  className={`text-white/80 ${
                    errors.City ? "text-red-400" : ""
                  }`}
                >
                  City *
                </span>
                <input
                  ref={(el) => {
                    refs.current.City = el;
                  }}
                  type="text"
                  name="City"
                  value={formData.City}
                  onChange={handleChange}
                  className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none bg-black/40 text-white ${
                    errors.City
                      ? "border-red-500 focus:border-red-500"
                      : "border-white/20 focus:border-cyan-400"
                  }`}
                  placeholder="Los Angeles"
                />
                {errors.City && (
                  <p className="text-red-400 text-xs mt-1">{errors.City}</p>
                )}
              </label>
              <label className="block text-sm">
                <span
                  className={`text-white/80 ${
                    errors.PostalCode ? "text-red-400" : ""
                  }`}
                >
                  Postal Code *
                </span>
                <input
                  ref={(el) => {
                    refs.current.PostalCode = el;
                  }}
                  type="text"
                  name="PostalCode"
                  value={formData.PostalCode}
                  onChange={handleChange}
                  className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none bg-black/40 text-white ${
                    errors.PostalCode
                      ? "border-red-500 focus:border-red-500"
                      : "border-white/20 focus:border-cyan-400"
                  }`}
                  placeholder="90001"
                />
                {errors.PostalCode && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.PostalCode}
                  </p>
                )}
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isMutating}
              className={`hover-lift press focus-glow ring-0 w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-4 px-6 rounded-lg text-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-colors pixel-button flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                isMutating
                  ? "bg-gray-500 text-gray-300 border-gray-400 cursor-not-allowed"
                  : "bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400"
              }`}
            >
              {isMutating ? "Saving..." : "Save"}
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
};

export default ShippingAddressForm;

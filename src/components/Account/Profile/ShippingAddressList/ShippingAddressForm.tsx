"use client";

import { useEffect, useRef, useState } from "react";
import type { AddLocation } from "@/types/location";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import Modal from "@/components/Common/Modal";
import Alert from "@/components/UI/Alert";
import { X } from "lucide-react";
import { KeyedMutator } from "swr";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  refetch: KeyedMutator<any>;
}

const postAddress = async (url: string, { arg }: { arg: AddLocation }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

const ShippingAddressForm = ({ isOpen, onClose, refetch }: Props) => {
  const USER_ID = 1;

  const [formData, setFormData] = useState<AddLocation>({
    UserId: USER_ID,
    Address1: "",
    Address2: "",
    City: "",
    State: "",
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

  // Reset when modal closes
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        UserId: USER_ID,
        Address1: "",
        Address2: "",
        City: "",
        State: "",
        Country: "",
        PostalCode: "",
      });
      setErrors({});
      setAlert(null);
    }
  }, [isOpen]);

  // 🔔 Auto-hide alert after 3 seconds
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => setAlert(null), 3000);
      return () => clearTimeout(timer);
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
    if (!formData.PostalCode.trim())
      newErrors.PostalCode = "Postal code is required.";
    if (!formData.Country.trim()) newErrors.Country = "Country is required.";
    return newErrors;
  };

  const focusFirstError = (
    errs: Partial<Record<keyof AddLocation, string>>
  ) => {
    const first = Object.keys(errs)[0] as keyof AddLocation | undefined;
    if (first && refs.current[first]) refs.current[first]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setAlert(null);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstError(validationErrors);
      setAlert({
        severity: "error",
        message: "Please fill out all required fields before submitting.",
      });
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
      } else {
        setAlert({
          severity: "error",
          message: "No response received. Please try again.",
        });
      }
    } catch (err) {
      console.error("❌ Error creating address:", err);
      setAlert({
        severity: "error",
        message: "Failed to save shipping address. Please try again.",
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
                placeholder="123 Main St"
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
                placeholder="Apt 4B"
              />
            </label>

            {/* City + State */}
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm text-white/60">
                State / Province
                <input
                  ref={(el) => {
                    refs.current.State = el;
                  }}
                  type="text"
                  name="State"
                  value={formData.State}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
                  placeholder="CA"
                />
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
            </div>

            {/* Postal Code + Country */}
            <div className="grid gap-3 sm:grid-cols-2">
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
                  onChange={handleChange}
                  className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none bg-black/40 text-white ${
                    errors.Country
                      ? "border-red-500 focus:border-red-500"
                      : "border-white/20 focus:border-cyan-400"
                  }`}
                  placeholder="US"
                />
                {errors.Country && (
                  <p className="text-red-400 text-xs mt-1">{errors.Country}</p>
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

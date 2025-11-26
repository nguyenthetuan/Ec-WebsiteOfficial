"use client";

import { useEffect, useRef, useState } from "react";
import type { AddLocation } from "@/types/location";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import Modal from "@/components/Common/Modal";
import Alert from "@/components/UI/Alert";
import { X } from "lucide-react";
import useSWR, { KeyedMutator } from "swr";
import countries from "@/data/countries.json";
import Image from "next/image";
import Loading from "@/components/UI/Loading";

interface Props {
  isOpen: boolean;
  editId: number;
  onClose: () => void;
  refetch: KeyedMutator<any>;
}

const post = async (url: string, { arg }: { arg: AddLocation }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

const ShippingAddressForm = ({ isOpen, editId, onClose, refetch }: Props) => {
  const [savedLocation, setSavedLocation] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("user-location");
      if (stored) setSavedLocation(JSON.parse(stored));
    }
  }, []);

  const { data: detectedLocation } = useSWR(
    savedLocation === null && isOpen ? "/api/location/detect" : null,
    fetcher,
    {
      shouldRetryOnError: false,
      revalidateOnFocus: false,
    }
  );

  const { data: locDetailData, isLoading: locDetailIsLoading } = useSWR(
    editId ? `/api/location/${editId}` : null,
    fetcher
  );

  const [formData, setFormData] = useState({
    Address1: "",
    Address2: "",
    City: "",
    Country: "",
    PostalCode: "",
    IsDefault: false,
  });

  const { trigger: create, isMutating: isCreating } = useSWRMutation(
    "/api/location/add-new",
    post
  );

  const { trigger: update, isMutating: isUpdating } = useSWRMutation(
    "/api/location/update",
    post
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
  }, [detectedLocation, savedLocation]);

  useEffect(() => {
    if (savedLocation && !formData.Country) {
      setFormData((prev) => ({
        ...prev,
        Country: savedLocation.country,
      }));
    }
  }, [savedLocation, formData.Country]);

  useEffect(() => {
    if (!isOpen) {
      setFormData((prev) => ({
        ...prev,
        Address1: "",
        Address2: "",
        City: savedLocation?.city,
        Country: savedLocation?.country,
        PostalCode: "",
      }));
      setErrors({});
      setAlert(null);
    }
  }, [isOpen, savedLocation]);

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
      let response;

      if (editId) {
        response = await update({ ...formData, ID: editId });
      } else {
        response = await create(formData);
      }

      if (response) {
        setAlert({
          severity: "success",
          message: editId
            ? "Shipping address updated successfully!"
            : "Shipping address created successfully!",
        });

        await refetch();
        setTimeout(() => onClose(), 1000);
      }
    } catch (err) {
      setAlert({
        severity: "error",
        message: editId
          ? "Failed to update shipping address."
          : "Failed to create shipping address.",
      });
    }
  };

  const [countryOpen, setCountryOpen] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (countryOpen && activeRef.current && listRef.current) {
      listRef.current.scrollTop =
        activeRef.current.offsetTop - listRef.current.clientHeight / 2;
    }
  }, [countryOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setCountryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!locDetailIsLoading && locDetailData?.success && locDetailData.data) {
      const d = locDetailData.data;

      setFormData({
        Address1: d.Address1 || "",
        Address2: d.Address2 || "",
        City: d.City || "",
        Country: d.Country || "",
        PostalCode: d.PostalCode || "",
        IsDefault: d.IsDefault,
      });

      setErrors({});
    }
  }, [locDetailData, locDetailIsLoading]);

  return (
    <Modal isOpen={isOpen} width={800}>
      <div className="w-full  bg-gray-900 border border-white/10 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900 border-b border-white/10 flex justify-between items-center px-6 py-4 z-10">
          <h2 className="text-2xl font-bold text-white pixel-font">
            {editId ? "Edit" : "Add New"} Shipping Address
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
          {locDetailIsLoading ? (
            <div className="flex items-center justify-center py-10">
              <Loading />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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
                  className={`text-white/80 ${errors.Address1 ? "text-red-400" : ""}`}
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
                  className={`mt-1 w-full rounded-lg border px-4 py-2 bg-black/40 text-white ${errors.Address1 ? "border-red-500" : "border-white/20"}`}
                  placeholder="Street Address (state/province, district,...)"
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
                  className="mt-1 w-full rounded-lg border px-4 py-2 bg-black/40 text-white border-white/20"
                  placeholder="Apt, suite, unit"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-3">
                {/* Country */}
                <label className="block text-sm">
                  <span
                    className={`text-white/80 ${errors.Country ? "text-red-400" : ""}`}
                  >
                    Country *
                  </span>

                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setCountryOpen((prev) => !prev)}
                      className="mt-1 w-full rounded-lg border px-4 py-2 bg-black/40 text-white border-white/20 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2 overflow-hidden">
                        {formData.Country && (
                          <Image
                            src={`https://flagcdn.com/${Object.keys(countries)
                              .find((k) => countries[k] === formData.Country)
                              ?.toLowerCase()}.svg`}
                            width={20}
                            height={15}
                            alt=""
                          />
                        )}

                        <span className="truncate whitespace-nowrap overflow-hidden">
                          {formData.Country || "Select country"}
                        </span>
                      </div>

                      <span>▼</span>
                    </button>

                    {countryOpen && (
                      <div
                        ref={listRef}
                        className="absolute left-0 right-0 mb-2 bg-gray-800 border border-white/20 rounded-lg max-h-60 overflow-auto z-[9999] shadow-xl bottom-full"
                      >
                        {Object.entries(countries).map(([code, name]) => {
                          const isActive = formData.Country === name;

                          return (
                            <div
                              key={code}
                              onClick={() => {
                                setFormData((prev) => ({
                                  ...prev,
                                  Country: name,
                                }));
                                setCountryOpen(false);
                              }}
                              ref={isActive ? activeRef : null}
                              className={`flex gap-2 items-center p-2 cursor-pointer ${
                                isActive
                                  ? "bg-cyan-600 text-white"
                                  : "hover:bg-gray-700"
                              }`}
                            >
                              <Image
                                src={`https://flagcdn.com/${code.toLowerCase()}.svg`}
                                width={20}
                                height={15}
                                alt=""
                              />
                              <span className="truncate whitespace-nowrap overflow-hidden">
                                {name}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {errors.Country && (
                    <p className="text-red-400 text-xs mt-1">
                      {errors.Country}
                    </p>
                  )}
                </label>

                {/* City */}
                <label className="block text-sm">
                  <span
                    className={`text-white/80 ${errors.City ? "text-red-400" : ""}`}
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
                    className={`mt-1 w-full rounded-lg border px-4 py-2 bg-black/40 text-white ${errors.City ? "border-red-500" : "border-white/20"}`}
                    placeholder="City"
                  />
                  {errors.City && (
                    <p className="text-red-400 text-xs mt-1">{errors.City}</p>
                  )}
                </label>

                {/* Postal */}
                <label className="block text-sm">
                  <span
                    className={`text-white/80 ${errors.PostalCode ? "text-red-400" : ""}`}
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
                    className={`mt-1 w-full rounded-lg border px-4 py-2 bg-black/40 text-white ${errors.PostalCode ? "border-red-500" : "border-white/20"}`}
                    placeholder="00000"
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
                disabled={isCreating || isUpdating}
                className={`w-full py-4 px-6 rounded-lg text-lg font-bold flex items-center justify-center ${
                  isCreating || isUpdating
                    ? "opacity-50"
                    : "bg-cyan-500 text-black"
                }`}
              >
                {isCreating || isUpdating
                  ? "Saving..."
                  : editId
                    ? "Update"
                    : "Save"}
              </button>
            </form>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default ShippingAddressForm;

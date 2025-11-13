"use client";

import Loading from "@/components/UI/Loading";
import axios from "axios";
import React, { useEffect, useState } from "react";
import useSWR from "swr";

type Address = {
  ID: number;
  UserId: number;
  Address1: string;
  Address2: string;
  City: string;
  State: string;
  Country: string;
  PostalCode: string;
  IsDefault: boolean;
  CreatedDate: string;
  ModifiedDate: string;
};

const fetcher = async (url: string) => {
  const res = await axios.get(url);
  return res.data.data;
};

interface SelectAddressProps {
  onSelect?: (address: Address) => void;
  selectedAddressId?: number | null;
}

const SelectAddress: React.FC<SelectAddressProps> = ({
  onSelect,
  selectedAddressId,
}) => {
  const { data, isLoading, error } = useSWR("/api/location/by-user", fetcher);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleSelect = (address: Address) => {
    setSelectedId(address.ID);
    onSelect?.(address);
  };

  useEffect(() => {
    if (!data || data.length === 0) return;

    if (selectedAddressId) {
      setSelectedId(selectedAddressId);
      return;
    }

    if (selectedId === null) {
      const defaultAddress = data.find((a) => a.IsDefault);
      const selected = defaultAddress || data[0];
      setSelectedId(selected.ID);
      onSelect?.(selected);
    }
  }, [data, selectedAddressId]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-400 bg-red-500/10 border border-red-500/30 p-4 rounded-lg text-sm">
        Failed to load addresses. Please try again later.
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center text-white/60 py-6">
        No saved addresses found. Please add one first.
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl bg-gray-900 rounded-2xl space-y-4">
      <h2 className="text-xl font-bold text-white mb-4">
        Select Delivery Address
      </h2>

      <div className="space-y-3">
        {data.map((addr: Address) => {
          const isSelected = selectedId === addr.ID;
          return (
            <button
              key={addr.ID}
              type="button"
              onClick={() => handleSelect(addr)}
              className={`w-full relative text-left p-4 rounded-lg border transition-all flex justify-between items-start ${
                isSelected
                  ? "border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-400/10"
                  : "border-white/10 hover:border-cyan-400/50 hover:bg-white/5"
              }`}
            >
              <div>
                <p className="text-white font-semibold">
                  {addr.Address1}
                  {addr.Address2 && `, ${addr.Address2}`}
                </p>
                <p className="text-sm text-white/70">
                  {addr.City}, {addr.State}, {addr.Country}
                </p>
                <p className="text-xs text-white/50">
                  Postal: {addr.PostalCode}
                </p>
              </div>

              {isSelected && (
                <div className="absolute top-3 right-3">
                  <span className="w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                    <span className="text-black text-xs">✓</span>
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SelectAddress;

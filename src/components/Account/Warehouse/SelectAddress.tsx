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
}

const SelectAddress: React.FC<SelectAddressProps> = ({ onSelect }) => {
  const { data, isLoading, error } = useSWR("/api/location/by-user", fetcher);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleSelect = (address: Address) => {
    setSelectedId(address.ID);
    onSelect?.(address);
  };

  useEffect(() => {
    if (!isLoading && data?.length) {
      const defaultAddress = data.find((a) => a.IsDefault);
      if (defaultAddress) {
        setSelectedId(defaultAddress.ID);
        onSelect?.(defaultAddress);
      } else {
        setSelectedId(data[0].ID);
      }
    }
  }, [data, isLoading, onSelect]);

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
    <div className="w-full max-w-3xl bg-gray-900 rounded-2x space-y-4">
      <h2 className="text-xl font-bold text-white mb-4">
        Select Delivery Address
      </h2>

      <div className="space-y-3">
        {data?.map((addr) => (
          <button
            key={addr.ID}
            onClick={() => handleSelect(addr)}
            className={`w-full relative text-left p-4 rounded-lg border transition-all flex justify-between items-start ${
              selectedId === addr.ID
                ? "border-cyan-400 bg-cyan-500/10"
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
              <p className="text-xs text-white/50">Postal: {addr.PostalCode}</p>
              {addr.IsDefault && (
                <span className="mt-1 inline-block px-2 py-0.5 text-xs font-semibold bg-cyan-500 text-black rounded-full">
                  Default
                </span>
              )}
            </div>

            {selectedId === addr.ID && (
              <div className="absolute top-0 right-0 p-3">
                <span className="w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                  <span className="text-black text-xs">✓</span>
                </span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SelectAddress;

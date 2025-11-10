"use client";

import React, { useState } from "react";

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

interface SelectAddressProps {
  addresses: Address[];
  onSelect?: (address: Address) => void;
}

const SelectAddress: React.FC<SelectAddressProps> = ({ addresses, onSelect }) => {
  // Chọn địa chỉ mặc định ban đầu
  const defaultAddress = addresses.find((a) => a.IsDefault) || addresses[0];
  const [selectedId, setSelectedId] = useState<number>(defaultAddress?.ID || 0);

  const handleSelect = (address: Address) => {
    setSelectedId(address.ID);
    onSelect?.(address);
  };

  return (
    <div className="w-full max-w-3xl bg-gray-900 border border-white/10 rounded-2xl p-6 space-y-4">
      <h2 className="text-xl font-bold text-white mb-4">Select Delivery Address</h2>

      <div className="space-y-3">
        {addresses.map((addr) => (
          <button
            key={addr.ID}
            onClick={() => handleSelect(addr)}
            className={`w-full text-left p-4 rounded-lg border transition-all flex justify-between items-start ${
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

            {/* Radio indicator */}
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                selectedId === addr.ID
                  ? "border-cyan-400"
                  : "border-white/30"
              }`}
            >
              {selectedId === addr.ID && (
                <div className="w-3 h-3 bg-cyan-400 rounded-full" />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Footer buttons */}
      <div className="pt-4 flex justify-end gap-3 border-t border-white/10 mt-4">
        <button className="px-5 py-2 rounded-lg border border-white/20 text-white hover:bg-white/10 transition">
          Cancel
        </button>
        <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold hover:from-cyan-400 hover:to-blue-400 transition">
          Continue
        </button>
      </div>
    </div>
  );
};

export default SelectAddress;

"use client";

import type { Location } from "@/types/location";

interface ShippingAddressCardProps {
  address: Location;
  isDefault?: boolean;
  openDelete: (id: number) => void;
}

const ShippingAddressCard = ({
  address,
  isDefault = false,
  openDelete,
}: ShippingAddressCardProps) => {
  return (
    <div className="w-full rounded-lg border border-white/10 bg-white/10 backdrop-blur-md hover:border-cyan-400/50 transition-all shadow-sm hover:shadow-cyan-500/10 p-3 flex flex-col justify-between">
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        {isDefault && (
          <span className="text-[11px] font-medium text-red-400 border border-red-400/60 rounded px-1.5 py-[1px] uppercase tracking-wide">
            Default
          </span>
        )}
        <div className="flex gap-3 text-sm font-medium">
          <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
            Edit
          </button>
          {!isDefault && (
            <button
              onClick={() => openDelete(address.ID)}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Middle section: Address + Button inline */}
      <div className="flex justify-between items-end">
        {/* Address Content */}
        <div className="text-white/90 leading-relaxed space-y-0.5">
          <p className="font-semibold text-white">{address.Address1}</p>
          {address.Address2 && <p>{address.Address2}</p>}
          <p>
            {address.City}
            {address.State && `, ${address.State}`}, {address.Country}
          </p>
          <p className="text-white/60 text-sm">{address.PostalCode}</p>
        </div>

        {/* Set Default Button */}
        {!isDefault && (
          <button className="text-sm text-gray-200 border border-gray-400/20 rounded-md px-2.5 py-[3px] hover:border-cyan-400/50 hover:text-cyan-300 transition-all ml-4 whitespace-nowrap">
            Set as Default
          </button>
        )}
      </div>
    </div>
  );
};

export default ShippingAddressCard;

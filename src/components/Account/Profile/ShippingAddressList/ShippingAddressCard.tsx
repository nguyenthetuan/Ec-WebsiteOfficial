"use client";

import type { Location } from "@/types/location";
import axios from "axios";
import { KeyedMutator } from "swr";
import useSWRMutation from "swr/mutation";

interface ShippingAddressCardProps {
  address: Location;
  openEdit: (id: number) => void;
  openDelete: (id: number) => void;
  refetch: KeyedMutator<any>;
}

const post = async (url: string, { arg }: { arg: number }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

const ShippingAddressCard = ({
  address,
  openEdit,
  openDelete,
  refetch,
}: ShippingAddressCardProps) => {
  const { trigger, isMutating } = useSWRMutation(
    "/api/location/set-default",
    post
  );

  const handleSetDefault = () => {
    trigger(address.ID, { onSuccess: () => refetch() });
  };

  return (
    <div
      className={`w-full relative rounded-lg border backdrop-blur-md hover:border-cyan-400/50 transition-all shadow-sm hover:shadow-cyan-500/10 p-3 flex flex-col justify-between ${
        address.IsDefault
          ? "border-cyan-400 bg-cyan-500/10"
          : "border-black/10 bg-black/10"
      }`}
    >
      {address.IsDefault && (
        <div className="absolute top-0 right-0 p-3">
          <span className="w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
            <span className="text-black text-xs">✓</span>
          </span>
        </div>
      )}
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex gap-3 text-sm font-medium">
          <button
            onClick={() => openEdit(address.ID)}
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Edit
          </button>
          {!address.IsDefault && (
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
        {!address.IsDefault && (
          <button
            disabled={isMutating}
            onClick={handleSetDefault}
            className={`text-sm border rounded-md px-2.5 py-[3px] ml-4 whitespace-nowrap transition-all
    ${
      isMutating
        ? "cursor-not-allowed opacity-50 text-gray-400 border-gray-400/30 bg-gray-700/40"
        : "text-gray-200 border-gray-400/20 hover:border-cyan-400/50 hover:text-cyan-300"
    }`}
          >
            {isMutating ? "Setting..." : "Set as Default"}
          </button>
        )}
      </div>
    </div>
  );
};

export default ShippingAddressCard;

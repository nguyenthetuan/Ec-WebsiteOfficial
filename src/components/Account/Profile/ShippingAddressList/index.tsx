"use client";

import Loading from "@/components/UI/Loading";
import axios from "axios";
import { useEffect, useState } from "react";
import useSWR from "swr";
import ShippingAddressCard from "./ShippingAddressCard";
import { ShippingAddressDelete } from "./ShippingAddressDelete";
import { MapPin } from "lucide-react";
import ShippingAddressForm from "./ShippingAddressForm";

const fetcher = (url) => axios.get(url).then((res) => res.data.data);

const ShippingAddressList = () => {
  const { data, isLoading, mutate } = useSWR("/api/location/by-user/", fetcher);
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [openAddForm, setOpenAddForm] = useState(false);

  const handleOpenDelete = (id: number) => {
    setDeleteId(id);
    setOpenDelete(true);
  };

  return (
    <div className="space-y-4 rounded-2xl border p-6 border-white/10 bg-white/5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold pixel-font text-white">
          Shipping Address
        </h2>
        <MapPin className="h-5 w-5 text-cyan-300" />
      </div>
      <p className="text-sm text-white/60">
        This address will be used automatically for warehouse consolidation
        shipments
      </p>
      <p
        className="text-white/90 underline cursor-pointer"
        onClick={() => setOpenAddForm(true)}
      >
        + Add new shipping address
      </p>
      <div className="flex flex-col space-y-2">
        {isLoading ? (
          <div className="flex items-center justify-center">
            <Loading />
          </div>
        ) : (
          data?.map((address) => (
            <ShippingAddressCard
              address={address}
              openDelete={handleOpenDelete}
            />
          ))
        )}
      </div>
      <ShippingAddressForm
        isOpen={openAddForm}
        onClose={() => setOpenAddForm(false)}
        refetch={mutate}
      />
      <ShippingAddressDelete
        isOpen={openDelete}
        onClose={() => setOpenDelete(false)}
        deleteId={deleteId}
        refetch={mutate}
      />
    </div>
  );
};

export default ShippingAddressList;

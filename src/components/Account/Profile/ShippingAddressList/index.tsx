"use client";

import Loading from "@/components/UI/Loading";
import axios from "axios";
import { useEffect, useState } from "react";
import useSWR from "swr";
import ShippingAddressCard from "./ShippingAddressCard";
import { ShippingAddressDelete } from "./ShippingAddressDelete";
import { MapPin } from "lucide-react";
import ShippingAddressForm from "./ShippingAddressForm";
import Alert from "@/components/UI/Alert";

const fetcher = (url: string) => axios.get(url).then((res) => res.data.data);

const ShippingAddressList = () => {
  const { data, isLoading, mutate } = useSWR("/api/location/by-user/", fetcher);

  console.log('data', data);

  const [openDelete, setOpenDelete] = useState(false);
  const [locId, setLocId] = useState<number | null>(null);
  const [openAddForm, setOpenAddForm] = useState(false);
  const [openAddAlert, setOpenAddAlert] = useState(false);

  const handleOpenDelete = (id: number) => {
    setLocId(id);
    setOpenDelete(true);
  };

  const handleCloseDelete = () => {
    setLocId(null);
    setOpenDelete(false);
  };

  const handleOpenEdit = (id: number) => {
    setLocId(id);
    setOpenAddForm(true);
  };

  const handleCloseEdit = () => {
    setLocId(null);
    setOpenAddForm(false);
  };

  const handleOpenAddAddress = () => {
    if (data?.length === 5) {
      setOpenAddAlert(true);
      return;
    }
    setOpenAddForm(true);
  };

  // Auto-close alert after 5 seconds
  useEffect(() => {
    if (openAddAlert) {
      const timer = setTimeout(() => {
        setOpenAddAlert(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [openAddAlert]);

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
        shipments (Please provide an correct address in English)
      </p>

      <p className="text-white/90 cursor-pointer">
        <span onClick={handleOpenAddAddress} className="underline">
          + Add new shipping address
        </span>{" "}
        {!isLoading && <span className="ms-2">{data?.length}/5</span>}
      </p>

      {openAddAlert && (
        <Alert
          title="You can only have 5 shipping addresses per account"
          severity="warning"
        >
          <p>Please delete an existing address before adding a new one.</p>
        </Alert>
      )}

      <div className="flex flex-col space-y-2">
        {isLoading ? (
          <div className="flex items-center justify-center">
            <Loading />
          </div>
        ) : (
          data?.map((address) => (
            <ShippingAddressCard
              key={address.ID}
              address={address}
              openEdit={handleOpenEdit}
              openDelete={handleOpenDelete}
              refetch={mutate}
            />
          ))
        )}
      </div>

      <ShippingAddressForm
        isOpen={openAddForm}
        onClose={handleCloseEdit}
        editId={locId}
        refetch={mutate}
      />
      <ShippingAddressDelete
        isOpen={openDelete}
        onClose={handleCloseDelete}
        deleteId={locId}
        refetch={mutate}
      />
    </div>
  );
};

export default ShippingAddressList;

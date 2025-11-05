import { X } from "lucide-react";
import Modal from "../Common/Modal";
import { Location } from "@/types/location";
import { useEffect, useState } from "react";
import ShippingAddressForm from "../Account/Profile/ShippingAddressList/ShippingAddressForm";
import { KeyedMutator } from "swr";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import Alert from "../UI/Alert"; // ✅ import your alert

interface Props {
  isOpen: boolean;
  onClose: () => void;
  shippingAddress: Location[];
  refetch: KeyedMutator<any>;
}

const post = async (url: string, { arg }: { arg: number }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

const ShippingAddressModal = ({
  isOpen,
  onClose,
  shippingAddress,
  refetch,
}: Props) => {
  const [selectedId, setSelectedId] = useState<string | number | null>(null);
  const [openForm, setOpenForm] = useState<boolean>(false);
  const [alert, setAlert] = useState<{
    severity: "success" | "error" | null;
    message: string;
  }>({ severity: null, message: "" });

  const { trigger, isMutating } = useSWRMutation(
    "/api/location/set-default",
    post
  );

  const handleSetDefault = async () => {
    try {
      await trigger(Number(selectedId), {
        onSuccess: () => {
          setAlert({
            severity: "success",
            message: "Default shipping address updated successfully!",
          });
          refetch();
        },
      });
    } catch (err: any) {
      setAlert({
        severity: "error",
        message: err?.response?.data?.message || "Failed to update address.",
      });
    }
  };

  useEffect(() => {
    if (shippingAddress?.length) {
      const defaultAddress = shippingAddress.find((a) => a.IsDefault);
      if (defaultAddress) {
        setSelectedId(defaultAddress.ID);
      } else {
        setSelectedId(null);
      }
    }
  }, [shippingAddress]);

  return (
    <>
      <ShippingAddressForm
        isOpen={openForm}
        onClose={() => setOpenForm(false)}
        refetch={refetch}
      />

      <Modal isOpen={isOpen && !openForm}>
        <div className="w-full max-w-2xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-gray-900 border-b border-white/10 flex justify-between items-center px-6 py-4 z-10">
            <h2 className="text-2xl font-bold text-white pixel-font">
              Select Shipping Address
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close modal"
              title="Close (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6 bg-gray-900">
            {/* ✅ Show alert */}
            {alert.severity && (
              <Alert
                severity={alert.severity}
                title={
                  alert.severity === "success"
                    ? "Success"
                    : "Something went wrong"
                }
                autoHideDuration={3000}
                onClose={() => setAlert({ severity: null, message: "" })}
              >
                {alert.message}
              </Alert>
            )}

            <div className="flex flex-wrap gap-3 pt-4">
              {shippingAddress
                .slice()
                .sort((a, b) =>
                  a.IsDefault === b.IsDefault ? 0 : a.IsDefault ? -1 : 1
                )
                .map((address) => {
                  const isSelected = selectedId === address.ID;

                  return (
                    <button
                      key={address.ID || address.Address1}
                      type="button"
                      onClick={() => setSelectedId(address.ID)}
                      className={`relative w-full text-left p-4 rounded-lg border-2 transition-all mb-2 ${
                        isSelected
                          ? "border-cyan-400 bg-cyan-500/10"
                          : "border-white/20 bg-white/5 hover:border-cyan-400/50"
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-0 right-0 p-3">
                          <span className="w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                            <span className="text-black text-xs">✓</span>
                          </span>
                        </div>
                      )}

                      <div className="text-sm text-white/80 leading-relaxed">
                        <p className="truncate-2-lines">{address.Address1}</p>
                        {address.Address2 && (
                          <p className="truncate-2-lines">{address.Address2}</p>
                        )}
                        <p>
                          {address.City}, {address.Country}
                        </p>
                        <p>Postal Code: {address.PostalCode}</p>
                      </div>
                    </button>
                  );
                })}
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end space-x-2">
              <button
                onClick={() => setOpenForm(true)}
                className="hover-lift press focus-glow ring-0 py-4 px-6 rounded-lg font-bold text-cyan-400 border-2 border-cyan-500/50 bg-transparent hover:border-cyan-400 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors pixel-button flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add new Address
              </button>
              <button
                className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-4 px-6 rounded-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-colors pixel-button flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!selectedId || isMutating}
                onClick={handleSetDefault}
              >
                {isMutating ? "Saving..." : "Save Address"}
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ShippingAddressModal;

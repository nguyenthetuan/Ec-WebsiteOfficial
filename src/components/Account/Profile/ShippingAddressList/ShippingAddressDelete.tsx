import Modal from "@/components/Common/Modal";
import axios from "axios";
import { KeyedMutator } from "swr";
import useSWRMutation from "swr/mutation";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  deleteId: number;
  refetch: KeyedMutator<any>;
}

const deleteAddress = async (url: string, { arg }: { arg: number }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

export const ShippingAddressDelete = ({
  isOpen,
  onClose,
  deleteId,
  refetch,
}: Props) => {
  const { trigger, isMutating } = useSWRMutation(
    "/api/location/delete",
    deleteAddress
  );

  const handleDelete = () => {
    trigger(deleteId, {
      onSuccess: () => {
        onClose();
        refetch();
      },
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 text-center w-[320px]">
        <h2 className="text-lg font-bold text-white mb-2">Delete address?</h2>
        <p className="text-white/70 text-sm mb-4">
          Are you sure you want to delete this shipping address?
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={isMutating}
            className={`px-4 py-2 rounded flex items-center justify-center gap-2 transition-all 
    ${
      isMutating
        ? "bg-red-800 text-white/70 cursor-not-allowed"
        : "bg-red-500 hover:bg-red-400 text-white"
    }`}
          >
            {isMutating ? "Deleting..." : "Confirm"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

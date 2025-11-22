import SelectAddress from "@/components/Account/Warehouse/SelectAddress";
import { Location } from "@/types/location";

type StepAddressProps = {
  onSelectAddress: (address: Location) => void;
};

const StepAddress = ({ onSelectAddress }: StepAddressProps) => {
  return (
    <div className="p-6 space-y-6">
      <div className="space-y-6">
        <SelectAddress onSelect={onSelectAddress} />
      </div>
    </div>
  );
};

export default StepAddress;


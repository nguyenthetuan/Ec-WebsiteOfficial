"use client";

import { useMemo, useState } from "react";
import Modal from "@/components/Common/Modal";
import Loading from "@/components/UI/Loading";
import { WarehouseItem } from "@/types/warehouse";
import { Location } from "@/types/location";
import StepReview from "./Steps/StepReview";
import StepAddress from "./Steps/StepAddress";
import StepShipping from "./Steps/StepShipping";
import StepPayment from "./Steps/StepPayment";
import { useDHLRates } from "./hooks/useDHLRates";
import { useConsolidationCheckout } from "./hooks/useConsolidationCheckout";
import { getWeightSummary, DHLRate } from "./utils";
import { paymentOptions } from "./constants";

interface ConsolidationShipmentProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItems: WarehouseItem[];
  totalWeight: number;
  totalChargeableWeight: number;
  totalVolumetricWeight: number;
}

const steps = [
  { id: 1, label: "Review" },
  { id: 2, label: "Address" },
  { id: 3, label: "Shipping" },
  { id: 4, label: "Payment" },
] as const;

const ConsolidationShipment = ({
  isOpen,
  onClose,
  selectedItems,
  totalWeight,
  totalChargeableWeight,
  totalVolumetricWeight,
}: ConsolidationShipmentProps) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedAddress, setSelectedAddress] = useState<Location | null>(null);
  console.log(selectedAddress);
  
  const [selectedRate, setSelectedRate] = useState<DHLRate | null>(null);
  const [selectedPayment, setSelectedPayment] = useState(paymentOptions[0].key);

  const weightSummary = useMemo(
    () => getWeightSummary(totalWeight, totalChargeableWeight, totalVolumetricWeight),
    [totalChargeableWeight, totalVolumetricWeight, totalWeight]
  );

  const { rates, ratesLoading, ratesError, refetchRates } = useDHLRates({
    currentStep,
    selectedItems,
    selectedAddress,
    totalWeight,
    totalChargeableWeight,
    totalVolumetricWeight,
  });

  const { handleCompletePayment, isProcessing } = useConsolidationCheckout({
    selectedAddress,
    selectedRate,
    selectedItems,
    selectedPayment,
    onClose,
    totalWeight,
    totalChargeableWeight,
    totalVolumetricWeight,
  });

  const handleStepChange = (step: 1 | 2 | 3 | 4) => {
    setCurrentStep(step);
  };

  const isContinueDisabled =
    (currentStep === 1 && selectedItems.length === 0) ||
    (currentStep === 2 && !selectedAddress) ||
    (currentStep === 3 &&
      (!selectedRate || rates.length === 0 || ratesLoading)) ||
    (currentStep === 4 && (isProcessing || !selectedAddress || !selectedRate));

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepReview selectedItems={selectedItems} weightSummary={weightSummary} />
        );
      case 2:
        return <StepAddress onSelectAddress={setSelectedAddress} />;
      case 3:
        return (
          <StepShipping
            selectedAddress={selectedAddress}
            weightSummary={weightSummary}
            selectedItemsCount={selectedItems.length}
            rates={rates}
            ratesLoading={ratesLoading}
            ratesError={ratesError}
            selectedRate={selectedRate}
            onSelectRate={setSelectedRate}
            onRetryRates={refetchRates}
          />
        );
      case 4:
        return (
          
          <StepPayment
            selectedRate={selectedRate}
            selectedAddress={selectedAddress}
            selectedItems={selectedItems}
            selectedPayment={selectedPayment}
            onSelectPayment={setSelectedPayment}
            weightSummary={weightSummary}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Modal isOpen={isOpen}>
      <div className="w-full max-w-4xl bg-gray-900 border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900 border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white pixel-font">
              Consolidation Shipment
            </h2>
            <div className="flex items-center gap-2 mt-2">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center gap-2">
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      currentStep === step.id
                        ? "bg-cyan-500 text-black"
                        : "bg-white/10 text-white/60"
                    }`}
                  >
                    {step.id}. {step.label}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-8 h-px bg-white/20" />
                  )}
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-x w-6 h-6"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {renderStep()}

        <div className="sticky bottom-0 bg-gray-900 border-t border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {currentStep > 1 && (
              <button
                onClick={() => handleStepChange((currentStep - 1) as 1 | 2 | 3 | 4)}
                className="px-6 py-3 border border-white/20 rounded-lg text-white hover:bg-white/10 transition-colors"
              >
                Back
              </button>
            )}
          </div>

          <button
            disabled={isContinueDisabled}
            onClick={() => {
              if (currentStep < 4) {
                handleStepChange((currentStep + 1) as 1 | 2 | 3 | 4);
              } else {
                handleCompletePayment();
              }
            }}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isProcessing ? (
              <div className="flex items-center gap-x-2">
                <Loading height={20} color="#000" />
                <span>PROCESSING...</span>
              </div>
            ) : (
              <span>{currentStep === 4 ? "Complete Payment" : "Continue"}</span>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConsolidationShipment;


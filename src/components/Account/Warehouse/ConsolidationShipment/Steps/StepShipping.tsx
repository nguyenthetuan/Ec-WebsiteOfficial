import { Location } from "@/types/location";
import { DHLRate, WeightSummary } from "../utils";
import { BOX_WEIGHT } from "../constants";

type StepShippingProps = {
  selectedAddress: Location | null;
  weightSummary: WeightSummary;
  selectedItemsCount: number;
  rates: DHLRate[];
  ratesLoading: boolean;
  ratesError: string | null;
  selectedRate: DHLRate | null;
  onSelectRate: (rate: DHLRate) => void;
  onRetryRates: () => void;
};

const StepShipping = ({
  selectedAddress,
  weightSummary,
  selectedItemsCount,
  rates,
  ratesLoading,
  ratesError,
  selectedRate,
  onSelectRate,
  onRetryRates,
}: StepShippingProps) => {
  
  return (
    <div className="p-6 space-y-6">
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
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
            className="lucide lucide-package w-6 h-6 text-cyan-400"
          >
            <path d="m7.5 4.27 9 5.15" />
            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            <path d="m3.3 7 8.7 5 8.7-5" />
            <path d="M12 22V12" />
          </svg>
          Select Shipping Method
        </h3>

        {selectedAddress && (
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <p className="text-sm text-white/60 mb-1">Shipping to:</p>
            <p className="text-white font-medium">
              {selectedAddress.Address1}
              {selectedAddress.Address2 && `, ${selectedAddress.Address2}`}
            </p>
            <p className="text-sm text-white/70">
              {selectedAddress.City}, {selectedAddress.State},{" "}
              {selectedAddress.Country} {selectedAddress.PostalCode}
            </p>
          </div>
        )}

        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
          <h4 className="font-semibold text-cyan-300 mb-3">Shipment Details</h4>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-white/60">Weight</p>
              <p className="text-lg font-bold text-white">
                {weightSummary.totalChargeableWeightWithBox.toFixed(2)} kg
              </p>
              <p className="text-xs text-white/40">(+{BOX_WEIGHT}kg box)</p>
            </div>
            <div>
              <p className="text-xs text-white/60">Items</p>
              <p className="text-lg font-bold text-white">{selectedItemsCount}</p>
            </div>
            <div>
              <p className="text-xs text-white/60">Total Weight</p>
              <p className="text-lg font-bold text-cyan-400">
                {weightSummary.totalWeightWithBox.toFixed(2)} kg
              </p>
              <p className="text-xs text-white/40">(+{BOX_WEIGHT}kg box)</p>
            </div>
          </div>
        </div>

        {ratesLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
            <span className="ml-3 text-white">Loading shipping rates...</span>
          </div>
        ) : ratesError ? (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 space-y-3">
            <p className="text-red-400">{ratesError}</p>
            <button
              type="button"
              className="text-sm text-cyan-300 underline"
              onClick={onRetryRates}
            >
              Try again
            </button>
          </div>
        ) : rates.length > 0 ? (
          <div className="space-y-3">
            <h4 className="font-semibold text-white mb-3">
              Available Shipping Options
            </h4>
            {rates.map((rate, index) => {
              const isSelected = selectedRate?.productCode === rate.productCode;
              const priceInfo = rate.totalPrice?.[0];
              return (
                <div
                  key={`${rate.productCode}-${index}`}
                  className={`rounded-lg p-4 border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-cyan-500/20 border-cyan-400"
                      : "bg-white/5 border-white/10 hover:border-cyan-400/50"
                  }`}
                  onClick={() => onSelectRate(rate)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            isSelected ? "border-cyan-400" : "border-white/30"
                          }`}
                        >
                          {isSelected && (
                            <div className="w-3 h-3 bg-cyan-400 rounded-full" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-white">
                            {rate.productName}
                          </p>
                          {rate.deliveryCapabilities?.estimatedDeliveryDateAndTime && (
                            <p className="text-sm text-white/60 mt-1">
                              Estimated delivery:{" "}
                              {new Date(
                                rate.deliveryCapabilities.estimatedDeliveryDateAndTime
                              ).toLocaleDateString()}
                            </p>
                          )}
                          {rate.deliveryCapabilities?.totalTransitDays && (
                            <p className="text-xs text-white/50 mt-1">
                              Transit time:{" "}
                              {rate.deliveryCapabilities.totalTransitDays} days
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      {priceInfo ? (
                        <>
                          <p className="text-xl font-bold text-cyan-400">
                            {priceInfo.priceCurrency} {priceInfo.price.toFixed(2)}
                          </p>
                          
                        </>
                      ) : (
                        <p className="text-sm text-white/60">Price on request</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <p className="text-yellow-400">
              No shipping rates available. Please check your address and try again.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StepShipping;


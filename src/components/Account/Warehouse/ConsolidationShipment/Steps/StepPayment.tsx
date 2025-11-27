import Image from "next/image";
import { Location } from "@/types/location";
import { WarehouseItem } from "@/types/warehouse";
import { DHLRate, WeightSummary } from "../utils";
import { paymentOptions } from "../constants";

type StepPaymentProps = {
  selectedRate: DHLRate | null;
  selectedAddress: Location | null;
  selectedItems: WarehouseItem[];
  selectedPayment: string;
  onSelectPayment: (payment: string) => void;
  weightSummary: WeightSummary;
};

const StepPayment = ({
  selectedRate,
  selectedAddress,
  selectedItems,
  selectedPayment,
  onSelectPayment,
  weightSummary,
}: StepPaymentProps) => {
  const priceInfo = selectedRate?.totalPrice?.[0];
  console.log("selectedAddressâ",selectedAddress);
  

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
            className="lucide lucide-credit-card w-6 h-6 text-cyan-400"
          >
            <rect width="20" height="14" x="2" y="5" rx="2" />
            <line x1="2" x2="22" y1="10" y2="10" />
          </svg>
          Payment Summary
        </h3>

        {selectedRate && (
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <h4 className="font-semibold text-white mb-3">Shipping Method</h4>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">
                  {selectedRate.productName}
                </p>
                {selectedRate.deliveryCapabilities
                  ?.estimatedDeliveryDateAndTime && (
                  <p className="text-sm text-white/60 mt-1">
                    Estimated delivery:{" "}
                    {new Date(
                      selectedRate.deliveryCapabilities.estimatedDeliveryDateAndTime
                    ).toLocaleDateString()}
                  </p>
                )}
              </div>
              {priceInfo && (
                <p className="text-xl font-bold text-cyan-400">
                  {priceInfo.priceCurrency} {priceInfo.price.toFixed(2)}
                </p>
              )}
            </div>
          </div>
        )}

        {selectedAddress && (
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <h4 className="font-semibold text-white mb-3">Delivery Address</h4>
            <p className="text-white">
              {selectedAddress.Address1}
              {selectedAddress.Address2 && `, ${selectedAddress.Address2}`}
            </p>
            <p className="text-sm text-white/70">
              {selectedAddress.City}, {selectedAddress.State},{" "}
              {selectedAddress.Country} {selectedAddress.PostalCode}
            </p>
          </div>
        )}

        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <h4 className="font-semibold text-white mb-3">
            Items ({selectedItems.length})
          </h4>
          <div className="space-y-2">
            {selectedItems.slice(0, 3).map((item) => (
              <div key={item.ID} className="flex items-center gap-3">
                <Image
                  src={item.ProductImage}
                  alt={item.ProductName}
                  width={40}
                  height={40}
                  className="w-10 h-10 object-cover rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">
                    {item.ProductName_EN}
                  </p>
                  <p className="text-xs text-white/60">
                    Order: {item.OrderCode}
                  </p>
                </div>
              </div>
            ))}
            {selectedItems.length > 3 && (
              <p className="text-sm text-white/60 text-center pt-2">
                +{selectedItems.length - 3} more items
              </p>
            )}
          </div>
        </div>

        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
          <h4 className="font-semibold text-cyan-300 mb-3">Total Summary</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-white">
              <span>Subtotal ({selectedItems.length} items):</span>
              <span>{weightSummary.totalWeightWithBox.toFixed(2)} kg</span>
            </div>
            {priceInfo && (
              <div className="flex justify-between text-white">
                <span>Shipping:</span>
                <span className="text-cyan-400">
                  {priceInfo.priceCurrency} {priceInfo.price.toFixed(2)}
                </span>
              </div>
            )}
            <div className="border-t border-white/20 pt-2 mt-2">
              <div className="flex justify-between">
                <span className="text-lg font-bold text-white">Total:</span>
                <span className="text-xl font-bold text-cyan-400">
                  {priceInfo
                    ? `${priceInfo.priceCurrency} ${priceInfo.price.toFixed(2)}`
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-bold text-white pixel-font">
            Payment Method
          </h4>
          <div className="grid gap-3 md:grid-cols-3">
            {paymentOptions.map(({ key, icon, title, description }) => {
              const isActive = selectedPayment === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectPayment(key)}
                  className={`rounded-xl border px-4 py-3 text-left transition-all hover:border-cyan-400/60 hover:bg-white/10 ${
                    isActive
                      ? "border-cyan-400 bg-cyan-500/10 text-white"
                      : "border-white/15 bg-white/5 text-white/80"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg">{icon}</span>
                    {isActive && (
                      <span className="text-xs font-semibold text-cyan-200">
                        Selected
                      </span>
                    )}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">
                    {title}
                  </div>
                  <div className="text-xs text-white/60">{description}</div>
                </button>
              );
            })}
          </div>

          {selectedPayment === "Paypal" && (
            <div className="rounded-lg border border-yellow-400/40 bg-yellow-500/10 p-3 text-sm text-white/80">
              Secure payment with PayPal. Click &quot;Complete Payment&quot; to
              proceed to PayPal.
            </div>
          )}

          {selectedPayment === "CreditCard" && (
            <div className="space-y-3">
              <div className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 p-3 text-sm text-white/80">
                Online payments support 3D Secure. Enter the one-time code on
                the next screen to confirm your payment.
              </div>
              <input
                type="text"
                placeholder="Cardholder Name"
                className="w-full px-4 py-2 rounded-lg text-white placeholder-white/50 focus:outline-none transition-colors border border-white/10 bg-white/5 focus:border-cyan-400"
              />
              <input
                type="text"
                placeholder="Card Number"
                className="w-full px-4 py-2 rounded-lg text-white placeholder-white/50 focus:outline-none transition-colors border border-white/10 bg-white/5 focus:border-cyan-400"
              />
              <div className="flex space-x-4">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-1/2 px-4 py-2 rounded-lg text-white placeholder-white/50 focus:outline-none transition-colors border border-white/10 bg-white/5 focus:border-cyan-400"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className="w-1/2 px-4 py-2 rounded-lg text-white placeholder-white/50 focus:outline-none transition-colors border border-white/10 bg-white/5 focus:border-cyan-400"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StepPayment;

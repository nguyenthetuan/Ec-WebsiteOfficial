"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import Loading from "../UI/Loading";
import { decreaseTotalItems } from "@/lib/store/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import PayPalButton from "../PayPal/PayPalButton";
import PayPalProvider from "../PayPal/PayPalProvider";
import { Checkout, CheckoutResponse, OrderSummaryProps } from "@/types/order";
import useSWR from "swr";
import ShippingAddressModal from "./ShippingAddressModal";

const paymentOptions = [
  {
    key: "COD",
    icon: "💵",
    title: "Cash on Delivery",
    description: "Pay when you receive",
  },
  {
    key: "CreditCard",
    icon: "💳",
    title: "Credit Card",
    description: "Visa / MasterCard / Amex",
  },
  {
    key: "Paypal",
    icon: "🏦",
    title: "Paypal",
    description: "Paypal online payment",
  },
];

async function checkoutRequest(url: string, { arg }: { arg: Checkout }) {
  const res = await axios.post<CheckoutResponse>(url, arg);
  return res.data;
}
const fetcher = (url) => axios.get(url).then((res) => res.data.data);

const OrderSummary = ({
  deliType,
  onOpenEstimateShipping,
  productId,
}: OrderSummaryProps) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [rates, setRates] = useState<any[]>([]);
  const [selectedRate, setSelectedRate] = useState<any>(null);
  const [selectedPayment, setSelectedPayment] = useState("COD");
  const [estimatorData, setEstimatorData] = useState({
    weight: 0,
    length: 0,
    width: 0,
    height: 0,
  });
  const [hasEstimated, setHasEstimated] = useState(false);
  const [openShipping, setOpenShipping] = useState(false);

  const { Products, TotalAmount } = useSelector(
    (state: RootState) => state.cart
  );

  const { trigger, isMutating } = useSWRMutation(
    "/api/checkout",
    checkoutRequest
  );
  const {
    data: locationData,
    isLoading: locationDataIsLoading,
    mutate,
  } = useSWR("/api/location/by-user", fetcher);

  const handleCreateOrder = async () => {
    try {
      const shippingCost =
        selectedRate && selectedRate.totalPrice && selectedRate.totalPrice[0]
          ? parseFloat(selectedRate.totalPrice[0].price)
          : 0;
      const defaultLoc = locationData?.find(
        (location) => location.IsDefault === true
      );

      const data = await trigger({
        userId: 1,
        productId,
        shippingAddressId: defaultLoc.ID,
        paymentMethod: selectedPayment,
        shipFee: shippingCost,
        deliveryMethod: deliType === "direct" ? 1 : 2,
      });

      if (!data?.success) {
        return;
      }
      console.log(data.data);

      dispatch(decreaseTotalItems());
      router.push(`/thanks?orderCode=${data.data?.OrderCode ?? ""}`);
    } catch (err: any) {
      console.error("Checkout error:", err);
      alert(err?.response?.data?.message || err?.message || "Checkout failed.");
    }
  };

  return (
    <>
      <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-8 sticky top-8">
        <h2 className="text-2xl font-bold text-white mb-6 pixel-font">
          Order Summary
        </h2>

        <div className="space-y-4 mb-6">
          {deliType === "PayPal" && (
            <div className="flex justify-between items-center">
              <span className="text-white/70">Paypal</span>
              <span className="font-bold text-white">
                ${TotalAmount?.toFixed(2) || "0.00"}
              </span>
            </div>
          )}

          {deliType === "direct" ? (
            <>
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <span className="text-white/70">
                    {selectedRate ? (
                      <span className="text-white">
                        {selectedRate.productName ||
                          selectedRate.localProductCode ||
                          "DHL Service"}
                      </span>
                    ) : hasEstimated && rates.length > 0 ? (
                      <span className="text-yellow-400">
                        Please select shipping in Estimator
                      </span>
                    ) : (
                      <span className="text-white/50">
                        Click "Estimate shipping" to calculate rates
                      </span>
                    )}
                  </span>
                </div>
                <span className="font-bold text-white">
                  {selectedRate &&
                  selectedRate.totalPrice &&
                  selectedRate.totalPrice[0]
                    ? `${
                        selectedRate.totalPrice[0].priceCurrency
                      } ${selectedRate.totalPrice[0].price.toFixed(2)}`
                    : "$0.00"}
                </span>
              </div>

              <div className="flex justify-between items-center mt-2">
                <div className="text-white/70">
                  <span>
                    DHL <span className="text-white/50">(2–5 days)</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenEstimateShipping) {
                      onOpenEstimateShipping({
                        onApply: (data) => {
                          setEstimatorData({
                            weight: data.weight,
                            length: data.length,
                            width: data.width,
                            height: data.height,
                          });
                          setRates(data.rates || []);
                          setSelectedRate(data.selectedRate || null);
                          setHasEstimated(true);
                        },
                      });
                    }
                  }}
                  className="text-sm px-3 py-1 rounded bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
                >
                  Estimate shipping
                </button>
              </div>

              {/* Rates display removed - handled in Estimator modal */}
            </>
          ) : (
            <>
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg mb-4">
                <p className="text-sm text-cyan-300 mb-2">
                  <strong>Warehouse Storage Selected</strong>
                </p>
                <p className="text-xs text-white/70">
                  International shipping cost will be determined when you select
                  items to ship from your warehouse inventory.
                </p>
                <p className="text-xs text-white/60 mt-2">
                  Only domestic shipping (Japan) will be charged now.
                </p>
              </div>
            </>
          )}

          <div className="mt-4 p-3 bg-white/5 border border-white/10 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white/80 font-medium">Coverage</span>
              <span className="text-white font-bold">$0.00</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                className="text-xs sm:text-sm px-3 py-2 rounded border transition-colors bg-cyan-500 text-black border-cyan-400"
                aria-pressed="true"
              >
                No Protection
              </button>
              <button
                className="text-xs sm:text-sm px-3 py-2 rounded border transition-colors bg-white/10 text-white/80 border-white/20 hover:bg-white/20"
                aria-pressed="false"
              >
                Inspection Only
              </button>
              <button
                className="text-xs sm:text-sm px-3 py-2 rounded border transition-colors bg-white/10 text-white/80 border-white/20 hover:bg-white/20"
                aria-pressed="false"
              >
                Delivery Insurance
              </button>
              <button
                className="text-xs sm:text-sm px-3 py-2 rounded border transition-colors bg-white/10 text-white/80 border-white/20 hover:bg-white/20"
                aria-pressed="false"
              >
                Full Coverage
              </button>
            </div>
          </div>

          <div className="border-t border-white/20 pt-4">
            {selectedRate && deliType === "direct" && (
              <div className="flex justify-between items-center text-sm mb-2">
                <span className="text-white/70">Shipping Cost</span>
                <span className="font-semibold text-cyan-300">
                  +
                  {selectedRate.totalPrice && selectedRate.totalPrice[0]
                    ? `${
                        selectedRate.totalPrice[0].priceCurrency
                      } ${selectedRate.totalPrice[0].price.toFixed(2)}`
                    : "$0.00"}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center text-xl font-bold">
              <span className="text-white">Total</span>
              <span className="neo-gradient pixel-font">
                $
                {(
                  (TotalAmount || 0) +
                  (selectedRate &&
                  deliType === "direct" &&
                  selectedRate.totalPrice &&
                  selectedRate.totalPrice[0]
                    ? parseFloat(selectedRate.totalPrice[0].price)
                    : 0)
                ).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
          <div className="flex items-center justify-between">
            <span>Payment status</span>
            <span className="rounded-full px-3 py-1 text-xs font-semibold bg-white/10 text-white/60">
              Waiting
            </span>
          </div>
          <p className="mt-2 text-white/60">
            Select a payment method and proceed to Checkout.
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <h3 className="text-xl font-bold text-white pixel-font">
            Payment Method
          </h3>
          <div className="grid gap-3 md:grid-cols-3">
            {paymentOptions.map(({ key, icon, title, description }) => {
              const isActive = selectedPayment === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedPayment(key)}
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

          {selectedPayment === "Paypal" ? (
            <div className="space-y-3">
              <div className="rounded-lg border border-yellow-400/40 bg-yellow-500/10 p-3 text-sm text-white/80">
                Secure payment with PayPal. You'll be redirected to PayPal to
                complete your payment.
              </div>
              <PayPalProvider>
                <PayPalButton
                  amount={
                    TotalAmount +
                    (selectedRate &&
                    selectedRate.totalPrice &&
                    selectedRate.totalPrice[0]
                      ? parseFloat(selectedRate.totalPrice[0].price)
                      : 0)
                  }
                  userId={1}
                  products={Products.map((p) => ({
                    productId: p.Product.ID,
                    quantity: p.Quantity,
                    unitPrice: p.Product.Price,
                    totalPrice: p.Product.Price * p.Quantity,
                  }))}
                  shippingMethod={
                    selectedRate
                      ? selectedRate.productName ||
                        selectedRate.localProductCode ||
                        "DHL Service"
                      : "N/A"
                  }
                  shippingCost={
                    selectedRate &&
                    selectedRate.totalPrice &&
                    selectedRate.totalPrice[0]
                      ? parseFloat(selectedRate.totalPrice[0].price)
                      : 0
                  }
                  paymentMethod={selectedPayment}
                  onSuccess={(orderId) => {
                    console.log("PayPal payment successful:", orderId);
                  }}
                  onError={(error) => {
                    console.error("PayPal payment error:", error);
                    alert("PayPal payment failed: " + error);
                  }}
                  className="w-full"
                />
              </PayPalProvider>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 p-3 text-sm text-white/80">
                Online payments support 3D Secure. Enter the one-time code on
                the next screen to confirm your payment.
              </div>
              <input
                type="text"
                placeholder="Cardholder Name"
                className="input-neo focus-glow ring-0 w-full"
              />
              <input
                type="text"
                placeholder="Card Number"
                className="input-neo focus-glow ring-0 w-full"
              />
              <div className="flex space-x-4">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="input-neo focus-glow ring-0 w-1/2"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className="input-neo focus-glow ring-0 w-1/2"
                />
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4 mb-6">
          <h3 className="text-xl font-bold text-white pixel-font">
            Shipping Address
          </h3>
          {locationDataIsLoading ? (
            <div className="flex items-center justify-center py-5">
              <Loading />
            </div>
          ) : (
            (() => {
              const defaultLoc = locationData?.find(
                (location) => location.IsDefault === true
              );

              if (!defaultLoc) {
                return (
                  <p className="text-white/60 text-sm">
                    No default shipping address found.
                  </p>
                );
              }

              return (
                <div className="w-full text-left p-4 rounded-lg border-2 transition-all mb-2 border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20">
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-bold text-white">
                      Default Shipping Address
                    </span>
                    <span className="w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                      <span className="text-black text-xs">✓</span>
                    </span>
                  </div>

                  <div className="text-sm text-white/80 leading-relaxed">
                    <p className="truncate-2-lines">{defaultLoc.Address1}</p>
                    {defaultLoc.Address2 && (
                      <p className="truncate-2-lines">{defaultLoc.Address2}</p>
                    )}
                    <p>
                      {defaultLoc.City}, {defaultLoc.Country}
                    </p>
                    <p>Postal Code: {defaultLoc.PostalCode}</p>
                  </div>
                </div>
              );
            })()
          )}
          <p
            onClick={() => setOpenShipping(true)}
            className="underline cursor-pointer text-blue-500"
          >
            Select another shipping address
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleCreateOrder}
            disabled={isMutating}
            className="hover-lift press focus-glow ring-0 w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-4 px-6 rounded-lg text-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-colors pixel-button flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isMutating ? (
              <div className="flex items-center gap-x-2 pixel-font">
                <Loading height={30} color="#000" />
                <span>PROCESSING...</span>
              </div>
            ) : (
              <span>Checkout</span>
            )}
          </button>

          <div className="text-center text-sm text-white/60">
            or{" "}
            <button
              onClick={() => router.push("/")}
              className="text-cyan-400 hover:text-cyan-300 underline"
            >
              Continue Shopping
            </button>
          </div>
        </div>

        {/* SHIPPING ADDRESS MODAL */}
      </div>
      {!locationDataIsLoading && (
        <ShippingAddressModal
          isOpen={openShipping}
          onClose={() => setOpenShipping(false)}
          shippingAddress={locationData}
          refetch={mutate}
        />
      )}
    </>
  );
};

export default OrderSummary;

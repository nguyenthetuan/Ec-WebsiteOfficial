"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import Loading from "../UI/Loading";
import { clearCart } from "@/lib/store/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { useShippingRates } from "@/hooks/useShippingRates";
import PayPalButton from "../PayPal/PayPalButton";
import PayPalProvider from "../PayPal/PayPalProvider";
import { CheckoutPayload, CheckoutResponse, OrderSummaryProps } from "@/types/order";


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

async function checkoutRequest(url: string, { arg }: { arg: CheckoutPayload }) {
  const res = await axios.post<CheckoutResponse>(url, arg);
  return res.data;
}

const OrderSummary = ({ number, deliType, onOpenEstimateShipping }: OrderSummaryProps) => {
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

  const { Products, TotalAmount } = useSelector(
    (state: RootState) => state.cart
  );

  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    addressLine1: "",
    city: "", 
    state: "",
    zip: "", 
    country: "",
    email: "",
    phone: "",
  });

  // No longer need useEffect for fetchRates - rates come from Estimator
  const [billingAddress, setBillingAddress] = useState({
    addressLine1: "",
    city: "",
    zip: "",
    country: "",
  });

  const { trigger, isMutating } = useSWRMutation(
    "/api/checkout",
    checkoutRequest
  );
  // handleEstimateShipping removed - estimation done in Estimator modal

  const handleCreateOrder = async () => {
    if (deliType === "store" && !shippingAddress.addressLine1) {
      alert("Please enter your shipping destination address.");
      return;
    }

    if (deliType === "PayPal") {
      try {
        const shippingCost =
          selectedRate && selectedRate.totalPrice && selectedRate.totalPrice[0]
            ? parseFloat(selectedRate.totalPrice[0].price)
            : 0;
        const total = TotalAmount + shippingCost;
        const internalOrderId = `ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
         const res = await axios.post(
           `/api/paypal/create-order`,
           {
             amount: total.toFixed(2),
             referenceId: internalOrderId,
             userId: 1,
             shippingAddress: {
               fullName: shippingAddress.fullName || "Customer",
               addressLine1: shippingAddress.addressLine1 || "",
               city: shippingAddress.city || "Ho Chi Minh City",
               postalCode: shippingAddress.zip || "700000",
               zip: shippingAddress.zip || "700000",
               countryCode: shippingAddress.country || "VN",
               country: shippingAddress.country || "VN",
               email: shippingAddress.email || "",
               phone: shippingAddress.phone || "",
             },
             billingAddress,
             products: Products.map(p => ({
               productId: p.Product.ID,
               productName: p.Product.Name,
               description: p.Product.Description || p.Product.Name,
               quantity: p.Quantity,
               unitPrice: p.Product.Price,
               totalPrice: (p.Product.Price * p.Quantity),
               weight: p.Weight || 1,
               length: p.Length || 30,
               width: p.Width || 20,
               height: p.Height || 10,
             })),
             shippingMethod: selectedRate ? (selectedRate.productName || selectedRate.localProductCode || 'DHL Service') : "N/A",
             shippingCost,
             paymentMethod: selectedPayment
           }
         );
        

        if (res.data.orderId && res.data.links) {
          const approveUrl = res.data.links.find(
            (l: any) => l.rel === "approve"
          )?.href;
          if (approveUrl) {
            localStorage.setItem('pendingPayPalOrder', JSON.stringify({
              orderId: res.data.orderId,
              internalOrderId,
              total,
              shippingCost,
              shippingMethod: selectedRate ? (selectedRate.productName || selectedRate.localProductCode || 'DHL Service') : "N/A",
              paymentMethod: selectedPayment,
              shippingAddress,
              billingAddress
            }));
            window.location.href = approveUrl;
          } else {
            alert("Failed to get PayPal approval URL");
          }
        } else {
          alert("Failed to create PayPal order");
        }
      } catch (error: any) {
        console.error("PayPal order creation error:", error);
        alert(error?.response?.data?.error || "Failed to create PayPal order");
      }
      return;
    }

    if (deliType === "direct" && !selectedRate) {
      alert("Please select a DHL shipping option before checkout.");
      return;
    }

    try {
      const shippingCost =
        selectedRate && selectedRate.totalPrice && selectedRate.totalPrice[0]
          ? parseFloat(selectedRate.totalPrice[0].price)
          : 0;
      const totalWithShipping = (TotalAmount || 0) + shippingCost;

      const data = await trigger({
        userId: 1,
        shippingAddressId: 1,
        paymentMethod: selectedPayment,
        shippingMethod: selectedRate
          ? selectedRate.productName ||
            selectedRate.localProductCode ||
            "DHL Service"
          : "N/A",
        shippingCost,
        totalAmount: totalWithShipping,
        products: Products.map(p => ({
          productName: p.Product.Name,
          description: p.Product.Description || p.Product.Name,
          quantity: p.Quantity,
          unitPrice: p.Product.Price,
          price: p.TotalPrice,
          weight: p.Weight || 1,
          length: p.Length || 30,
          width: p.Width || 20,
          height: p.Height || 10,
        })),
        shippingAddress: {
          fullName: shippingAddress.fullName || "Customer",
          addressLine1: shippingAddress.addressLine1 || "",
          city: shippingAddress.city || "Ho Chi Minh City",
          postalCode: shippingAddress.zip || "700000",
          zip: shippingAddress.zip || "700000",
          countryCode: shippingAddress.country || "VN",
          country: shippingAddress.country || "VN",
          email: shippingAddress.email || "",
          phone: shippingAddress.phone || "",
        },
      });

      if (!data?.success) {
        return;
      }
      console.log(data.data);

      dispatch(clearCart());
      router.push(
        `/thanks?orderId=${data.data?.OrderId ?? ""}&orderCode=${data.data?.OrderCode ?? ""}&trackingNumber=${data.data?.TrackingNumber || ""}`

      );
    } catch (err: any) {
      console.error("Checkout error:", err);
      alert(err?.response?.data?.message || err?.message || "Checkout failed.");
    }
  };

  return (
    <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-8 sticky top-8">
      <h2 className="text-2xl font-bold text-white mb-6 pixel-font">
        Order Summary
      </h2>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-white/70">{number} ITEM(S)</span>
          <span className="font-bold text-white">
            ${TotalAmount?.toFixed(2) || "0.00"}
          </span>
        </div>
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
                    <span className="text-white/50">Click "Estimate shipping" to calculate rates</span>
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
                      initialCountry: shippingAddress.country,
                      initialZip: shippingAddress.zip,
                      onApply: (data) => {
                        setShippingAddress((prev) => ({
                          ...prev,
                          country: data.country,
                          city: data.city,
                          zip: data.zip,
                        }));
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

            <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg space-y-3">
              <p className="text-sm text-yellow-300 font-semibold">
                Save Your Shipping Destination
              </p>
              <p className="text-xs text-white/70 mb-3">
                Enter your destination to enable automatic shipping rate
                calculation later
              </p>

              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Address Line 1"
                  className="input-neo focus-glow ring-0 w-full"
                  value={shippingAddress.addressLine1}
                  onChange={(e) =>
                    setShippingAddress({
                      ...shippingAddress,
                      addressLine1: e.target.value,
                    })
                  }
                />
                <div className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="City"
                    className="input-neo focus-glow ring-0 w-1/2"
                    value={shippingAddress.city}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        city: e.target.value,
                      })
                    }
                  />
                  <input
                    type="text"
                    placeholder="State"
                    className="input-neo focus-glow ring-0 w-1/2"
                    value={shippingAddress.state}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        state: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="ZIP"
                    className="input-neo focus-glow ring-0 w-1/2"
                    value={shippingAddress.zip}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        zip: e.target.value,
                      })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Country (e.g., US)"
                    className="input-neo focus-glow ring-0 w-1/2"
                    value={shippingAddress.country}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        country: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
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
                shippingAddress={shippingAddress}
                billingAddress={billingAddress}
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
              Online payments support 3D Secure. Enter the one-time code on the
              next screen to confirm your payment.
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
          Billing Address
        </h3>
        <input
          type="text"
          placeholder="Address Line 1"
          className="input-neo focus-glow ring-0 w-full"
          value={billingAddress.addressLine1}
          onChange={(e) =>
            setBillingAddress({
              ...billingAddress,
              addressLine1: e.target.value,
            })
          }
        />
        <input
          type="text"
          placeholder="City"
          className="input-neo focus-glow ring-0 w-full"
          value={billingAddress.city}
          onChange={(e) =>
            setBillingAddress({ ...billingAddress, city: e.target.value })
          }
        />
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="ZIP / Postal Code"
            className="input-neo focus-glow ring-0 w-1/2"
            value={billingAddress.zip}
            onChange={(e) =>
              setBillingAddress({ ...billingAddress, zip: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Country"
            className="input-neo focus-glow ring-0 w-1/2"
            value={billingAddress.country}
            onChange={(e) =>
              setBillingAddress({ ...billingAddress, country: e.target.value })
            }
          />
        </div>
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


    </div>
  );
};

export default OrderSummary;

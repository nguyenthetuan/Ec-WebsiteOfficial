"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Loading from "../UI/Loading";
import { clearCart } from "@/lib/store/cartSlice";
import { useDispatch } from "react-redux";

interface Props {
  number: number;
  deliType: "direct" | "store";
}

const paymentOptions = [
  {
    key: "credit",
    icon: "💳",
    title: "Credit Card",
    description: "Visa / MasterCard / Amex",
  },
  {
    key: "paypal",
    icon: "🅿️",
    title: "PayPal",
    description: "Secure redirect payment",
  },
  {
    key: "stripe",
    icon: "⚡",
    title: "Stripe Link",
    description: "One-click checkout",
  },
];

const OrderSummary = ({ number, deliType }: Props) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [selectedPayment, setSelectedPayment] = useState("credit");
  const [loading, setLoading] = useState(false);

  const handleCreateOrder = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: 1,
          shippingAddressId: 1,
          paymentMethod: selectedPayment,
        }),
      });

      // ✅ handle non-OK responses safely
      if (!res.ok) {
        const text = await res.text();
        let message = `Checkout failed (${res.status})`;
        try {
          const json = text ? JSON.parse(text) : null;
          if (json?.message) message = json.message;
        } catch {
          /* ignore */
        }
        alert(message);
        return;
      }

      // ✅ handle successful but empty body safely
      const text = await res.text();
      if (!text) {
        alert("Empty response from server. Please try again later.");
        return;
      }

      const data = JSON.parse(text);

      if (!data.success) {
        alert(`Failed to place order: ${data.message || "Unknown error"}`);
        return;
      }

      // ✅ Success — clear cart + redirect
      dispatch(clearCart());
      router.push(`/thanks?orderId=${data.data?.OrderId ?? ""}`);
    } catch (err: any) {
      console.error("Checkout error:", err);
      alert(err.message || "An unexpected error occurred during checkout.");
    } finally {
      setLoading(false);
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
          <span className="font-bold text-white">$0.00</span>
        </div>

        {deliType === "direct" ? (
          <>
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <span className="text-white/70">
                  <span className="text-white/50">No shipping selected</span>
                </span>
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
                  className="lucide lucide-chevron-down w-4 h-4 text-white/40"
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </div>
              <span className="font-bold text-white">$0.00</span>
            </div>

            <div className="flex justify-between items-center mt-2">
              <div className="text-white/70">
                <span className="text-white/50">No shipping selected</span>
              </div>
              <button className="text-sm px-3 py-1 rounded bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors">
                Estimate shipping
              </button>
            </div>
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
                  value="`123"
                />

                <div className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="City"
                    className="input-neo focus-glow ring-0 w-1/2"
                    value="`12"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    className="input-neo focus-glow ring-0 w-1/2"
                    value="123"
                  />
                </div>

                <div className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="ZIP"
                    className="input-neo focus-glow ring-0 w-1/2"
                    value="123"
                  />
                  <input
                    type="text"
                    placeholder="Country (e.g., US)"
                    className="input-neo focus-glow ring-0 w-1/2"
                    value="123"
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
          <div className="flex justify-between items-center text-xl font-bold">
            <span className="text-white">Total</span>
            <span className="neo-gradient pixel-font">$0.00</span>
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
                className={`rounded-xl border px-4 py-3 text-left transition-all 
              hover:border-cyan-400/60 hover:bg-white/10 
              ${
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
      </div>

      <div className="space-y-4 mb-6">
        <h3 className="text-xl font-bold text-white pixel-font">
          Billing Address
        </h3>
        <input
          type="text"
          placeholder="Address Line 1"
          className="input-neo focus-glow ring-0 w-full"
        />
        <input
          type="text"
          placeholder="City"
          className="input-neo focus-glow ring-0 w-full"
        />
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="ZIP / Postal Code"
            className="input-neo focus-glow ring-0 w-1/2"
          />
          <input
            type="text"
            placeholder="Country"
            className="input-neo focus-glow ring-0 w-1/2"
          />
        </div>
      </div>

      <div className="space-y-4">
        <button
          onClick={handleCreateOrder}
          disabled={loading}
          className="hover-lift press focus-glow ring-0 w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-4 px-6 rounded-lg text-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-colors pixel-button flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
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

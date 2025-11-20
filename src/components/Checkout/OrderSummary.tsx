"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import axios from "axios";
import useSWRMutation from "swr/mutation";
import fx from "money";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { decreaseTotalItems } from "@/lib/store/cartSlice";
import { setNotifyMessage } from "@/lib/store/notifySlice";

import { OrderSummaryProps } from "@/types/order";
import { DHLShipmentRequest } from "@/types/dhl";
import { Location } from "@/types/location";

import { getCountryCode } from "@/utils";

import Loading from "../UI/Loading";
import ShippingEstimator from "./ShippingEstimator";

const post = async (url: string, { arg }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

const OrderSummary = ({ deliType }: OrderSummaryProps) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [rates, setRates] = useState<any[]>([]);
  const [selectedRate, setSelectedRate] = useState<any>(null);

  const [selectedPayment, setSelectedPayment] = useState("Paypal");
  const [estimatorData, setEstimatorData] = useState({
    weight: 0,
    length: 0,
    width: 0,
    height: 0,
  });
  const [selectedLoc, setSelectedLoc] = useState<Location | null>(null);
  const [hasEstimated, setHasEstimated] = useState(false);
  const paypalWindowRef = useRef<Window | null>(null);
  const [isEstimateOpen, setIsEstimateOpen] = useState(false);
  const [estimateParams, setEstimateParams] = useState<{
    initialCountry?: string;
    initialZip?: string;
    onApply?: (data: {
      country: string;
      city: string;
      zip: string;
      weight: number;
      length: number;
      width: number;
      height: number;
    }) => void;
  } | null>(null);

  const { product } = useSelector((state: RootState) => state.checkout);

  const { trigger: checkout, isMutating: checkoutIsLoading } = useSWRMutation(
    "/api/checkout",
    post
  );
  const { trigger: getShipment, isMutating: getShipmentIsLoading } =
    useSWRMutation("/api/dhl/shipments", post);

  // Lắng nghe message từ PayPal popup
  useEffect(() => {
    const handlePayPalMessage = (event: MessageEvent) => {
      // Kiểm tra origin để bảo mật (thay YOUR_DOMAIN bằng domain thực tế)

      if (event.data.type === "PAYPAL_PAYMENT_SUCCESS") {
        // Đóng popup
        if (paypalWindowRef.current) {
          paypalWindowRef.current.close();
          paypalWindowRef.current = null;
        }

        // Giảm số lượng items trong cart
        dispatch(decreaseTotalItems());

        // Redirect đến trang thank you
        setTimeout(() => {
          router.push(
            `/thanks?orderCode=${event.data.orderCode || ""}&deliType=direct`
          );
        }, 1500);
      } else if (event.data.type === "PAYPAL_PAYMENT_CANCELLED") {
        // Đóng popup
        if (paypalWindowRef.current) {
          paypalWindowRef.current.close();
          paypalWindowRef.current = null;
        }
      } else if (event.data.type === "PAYPAL_PAYMENT_FAILED") {
        // Đóng popup
        if (paypalWindowRef.current) {
          paypalWindowRef.current.close();
          paypalWindowRef.current = null;
        }
      }
    };

    window.addEventListener("message", handlePayPalMessage);

    // Cleanup
    return () => {
      window.removeEventListener("message", handlePayPalMessage);
      if (paypalWindowRef.current) {
        paypalWindowRef.current.close();
      }
    };
  }, [dispatch, router]);

  const onOpenEstimateShipping = (params) => {
    setEstimateParams(params);
    setIsEstimateOpen(true);
  };

  const onSelectLocation = (loc: Location) => {
    setSelectedLoc(loc);
  };

  const handleCreateOrder = async () => {
    try {
      // ✅ Sửa: Dùng dhlPriceUSD (đã convert) thay vì giá JPY gốc
      const shippingCost =
        selectedRate &&
        deliType === "direct" &&
        selectedRate.totalPrice &&
        selectedRate.totalPrice[0]
          ? dhlPriceUSD // ✅ Dùng giá USD đã convert (number)
          : 0;

      if (!selectedLoc && deliType === "direct") {
        dispatch(
          setNotifyMessage({
            notifyMessage: "Please provide a shipping address before checkout",
            severity: "warning",
          })
        );
        return;
      }

      if (deliType === "direct" && !selectedRate) {
        dispatch(
          setNotifyMessage({
            notifyMessage: "Please estimate and select a shipping rate.",
            severity: "warning",
          })
        );
        return;
      }


      const response = await checkout({
        productId: product.ID,
        shippingAddressId: selectedLoc?.ID ? selectedLoc.ID : undefined,
        paymentMethod: selectedPayment,
        shipFee: dhlPriceUSD,
        deliveryMethod: deliType === "direct" ? 1 : 2,
        trackingNumber: undefined,
      });

      if (!response?.success || !response.data) {
        throw new Error("Checkout failed");
      }

      const orderData = response.data;

      if (selectedPayment === "Paypal" && (deliType === "direct" || deliType === "store")) {
        const paypalLink = orderData.PayPalApproveLink || orderData.approveLink;
        if (paypalLink) {
          const width = 700;
          const height = 750;
          const left = window.screenX + (window.outerWidth - width) / 2;
          const top = window.screenY + (window.outerHeight - height) / 2;

          paypalWindowRef.current = window.open(
            paypalLink,
            "PayPalPayment",
            `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes,status=no`
          );
          return;
        } else {
          dispatch(
            setNotifyMessage({
              notifyMessage: "PayPal link not found. Please try again.",
              severity: "error",
            })
          );
          return;
        }
      }

      dispatch(decreaseTotalItems());
      router.push(
        `/thanks?orderCode=${orderData.OrderCode ?? ""}&deliType=${deliType}`
      );
    } catch (err) {
      console.error("Checkout error:", err);
      dispatch(
        setNotifyMessage({
          notifyMessage: "An unexpected error occurred. Please try again.",
          severity: "error",
        })
      );
    }
  };

  useEffect(() => {
    fx.base = "USD";
    fx.rates = {
      USD: 1,
      JPY: 157.32,
    };
  }, []);

  const dhlPriceUSD = useMemo(() => {
    try {
      const rateData = Array.isArray(rates) ? rates[0] : rates;
      if (!fx.rates || !fx.rates.JPY) return 0;
      return fx.convert((rateData as any)?.totalPrice?.[0]?.price, {
        from: "JPY",
        to: "USD",
      });
    } catch (err) {
      console.warn("FX conversion failed:", err);
      return 0;
    }
  }, [rates]);

  return (
    <>
      {isEstimateOpen && estimateParams && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-2 sm:px-0">
          <div className="w-full sm:w-auto">
            <ShippingEstimator
              onClose={() => setIsEstimateOpen(false)}
              onSelectLocation={onSelectLocation}
              productId={product.ID}
              initialCountry={estimateParams.initialCountry}
              initialZip={estimateParams.initialZip}
              onApply={(data) => {
                if (estimateParams.onApply) {
                  estimateParams.onApply(data as any);
                }
                setIsEstimateOpen(false);
              }}
            />
          </div>
        </div>
      )}
      <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-8 sticky top-8">
        <h2 className="text-2xl font-bold text-white mb-6 pixel-font">
          Order Summary
        </h2>

        <div className="space-y-4 mb-6">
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
                    ? `${"USD"} ${dhlPriceUSD.toFixed(2)}`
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

          <div className="border-t border-white/20 pt-4">
            {selectedRate && deliType === "direct" && (
              <div className="flex justify-between items-center text-base mb-2">
                <span className="text-white/70">Shipping Cost</span>
                <span className="font-semibold text-cyan-300">
                  +
                  {selectedRate.totalPrice && selectedRate.totalPrice[0]
                    ? `$${dhlPriceUSD.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}`
                    : "$0.00"}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center text-xl font-bold">
              <span className="text-white">Total</span>
              <span className="neo-gradient pixel-font tracking-widest">
                $
                {Number(
                  (product.Price_USD || 0) +
                    (selectedRate &&
                    deliType === "direct" &&
                    selectedRate.totalPrice &&
                    selectedRate.totalPrice[0]
                      ? dhlPriceUSD
                      : 0)
                ).toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 my-6">
          <h3 className="text-xl font-bold text-white pixel-font">
            Payment Method
          </h3>

          {selectedPayment === "Paypal" ? (
            <div className="space-y-3">
              <div className="rounded-lg border border-yellow-400/40 bg-yellow-500/10 p-3 text-sm text-white/80">
                Secure payment with PayPal. Click "Checkout" button below to
                proceed to PayPal payment page.
              </div>
              <div className="rounded-md bg-gradient-to-r from-[#FFC439] to-[#FFB000] p-[2px] transition-all shadow-md">
                <div className="rounded-md py-2 px-4 flex items-center justify-center">
                  <Image
                    src="/images/payment/paypal.png"
                    alt="Paypal icon"
                    width={200}
                    height={50}
                    className="h-[40px] w-[200px] object-contain"
                  />
                </div>
              </div>
            </div>
          ) : selectedPayment === "CreditCard" ? (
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
          ) : (
            <></>
          )}
        </div>

        <div className="space-y-4">
          <button
            onClick={handleCreateOrder}
            disabled={checkoutIsLoading || getShipmentIsLoading}
            className="hover-lift press focus-glow ring-0 w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-4 px-6 rounded-lg text-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-colors pixel-button flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {checkoutIsLoading || getShipmentIsLoading ? (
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
    </>
  );
};

export default OrderSummary;

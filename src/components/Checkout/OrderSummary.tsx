"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Loading from "../UI/Loading";
import { decreaseTotalItems } from "@/lib/store/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { Checkout, OrderSummaryProps } from "@/types/order";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { setNotifyMessage } from "@/lib/store/notifySlice";
import { DHLShipmentRequest } from "@/types/dhl";
import { getCountryCode } from "@/utils";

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

const fetcher = (url) => axios.get(url).then((res) => res.data.data);
const checkoutReq = async (url: string, { arg }: { arg: Checkout }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

const OrderSummary = ({
  deliType,
  onOpenEstimateShipping,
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
  const paypalWindowRef = useRef<Window | null>(null);

  const { product } = useSelector((state: RootState) => state.checkout);

  const { data: locationData } = useSWR("/api/location/by-user", fetcher);

  const { trigger, isMutating } = useSWRMutation("/api/checkout", checkoutReq);

  // Lắng nghe message từ PayPal popup
  useEffect(() => {
    const handlePayPalMessage = (event: MessageEvent) => {
      // Kiểm tra origin để bảo mật (thay YOUR_DOMAIN bằng domain thực tế)
      // if (event.origin !== window.location.origin) return;

      if (event.data.type === "PAYPAL_PAYMENT_SUCCESS") {
        // Đóng popup
        if (paypalWindowRef.current) {
          paypalWindowRef.current.close();
          paypalWindowRef.current = null;
        }

        // Hiển thị thông báo thành công
        // dispatch(
        //   setNotifyMessage({
        //     notifyMessage: "Payment completed successfully!",
        //     severity: "success",
        //   })
        // );

        // Giảm số lượng items trong cart
        dispatch(decreaseTotalItems());

        // Redirect đến trang thank you
        setTimeout(() => {
          router.push(`/thanks?orderCode=${event.data.orderCode || ""}`);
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

  const handleCreateOrder = async () => {
    try {
      const shippingCost =
        selectedRate?.totalPrice?.[0]?.price
          ? parseFloat(selectedRate.totalPrice[0].price)
          : 0;
  
      const defaultLoc = locationData?.find((loc) => loc.IsDefault === true);
      if (!defaultLoc) {
        dispatch(
          setNotifyMessage({
            notifyMessage: "Please add a default shipping address before checkout!",
            severity: "error",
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
  
      let trackingNumber = "";
      if (deliType === "direct" && selectedRate) {
        try {
          const sanitizeNumber = (
            value: number,
            fallback: number,
            min?: number
          ) => {
            const parsed = Number(value);
            if (!Number.isFinite(parsed) || parsed <= 0) {
              return min ? Math.max(min, fallback) : fallback;
            }
            return min ? Math.max(min, parsed) : parsed;
          };

          const receiverEmail =
            defaultLoc.Email && defaultLoc.Email.trim().length > 0
              ? defaultLoc.Email
              : "customer@example.com";
          const receiverPhone =
            defaultLoc.PhoneNumber && defaultLoc.PhoneNumber.trim().length > 0
              ? defaultLoc.PhoneNumber
              : defaultLoc.Phone && defaultLoc.Phone.trim().length > 0
              ? defaultLoc.Phone
              : "+84123456789";
          const receiverAddressLine2 =
            defaultLoc.Address2 && defaultLoc.Address2.trim().length > 0
              ? defaultLoc.Address2
              : "N/A";
          const orderCode =
            product && product.ID
              ? `ORD-${product.ID}-${Date.now()}`
              : `ORD-${Date.now()}`;

          const packageWeight = sanitizeNumber(
            estimatorData.weight,
            selectedRate?.chargeableWeight || 0.5,
            0.001
          );
          const packageDimensions = {
            length: sanitizeNumber(estimatorData.length, 10, 1),
            width: sanitizeNumber(estimatorData.width, 10, 1),
            height: sanitizeNumber(estimatorData.height, 5, 1),
          };

          const dhlShipmentRequest: DHLShipmentRequest = {
            orderId: 0,
            orderCode,
            receiver: {
              name:
                defaultLoc.FullName && defaultLoc.FullName.trim().length > 0
                  ? defaultLoc.FullName
                  : defaultLoc.Address1,
              postalCode: defaultLoc.PostalCode,
              cityName: defaultLoc.City,
              countryCode: getCountryCode(defaultLoc.Country),
              addressLine1: defaultLoc.Address1,
              addressLine2: receiverAddressLine2,
              email: receiverEmail,
              phone: receiverPhone,
            },
            packages: [
              {
                productName: product?.Name || "Product",
                description: product?.Description || product?.Name || "Product",
                quantity: 1,
                unitPrice: product?.Price || 0,
                weight: Number(packageWeight.toFixed(3)),
                dimensions: {
                  length: Number(packageDimensions.length.toFixed(3)),
                  width: Number(packageDimensions.width.toFixed(3)),
                  height: Number(packageDimensions.height.toFixed(3)),
                },
              },
            ],
            declaredValueCurrency:
              selectedRate?.totalPrice?.[0]?.priceCurrency || "USD",
            productCode:
              selectedRate?.localProductCode ||
              selectedRate?.productCode ||
              "P",
          };
          
          const dhlResponse = await axios.post(
            "/api/dhl/shipments",
            dhlShipmentRequest,
            {
              headers: { "Content-Type": "application/json" },
            }
          );

          console.log("DHL Response (checkout):", dhlResponse.data);

          const dhlPayload =
            dhlResponse.data?.Data ?? dhlResponse.data?.data ?? {};
          const isDhlSuccess =
            dhlResponse.data?.Success ?? dhlResponse.data?.success ?? false;
          
          let resolvedTrackingNumber = null;
          if (dhlPayload.shipmentTrackingNumber) {
            resolvedTrackingNumber = dhlPayload.shipmentTrackingNumber;
          }

          if (!isDhlSuccess || !resolvedTrackingNumber) {
            dispatch(
              setNotifyMessage({
                notifyMessage:
                  "Failed to create DHL shipment. Please try again or contact support.",
                severity: "error",
              })
            );
          } else {
            trackingNumber = resolvedTrackingNumber;
            console.log("Tracking Number saved:", trackingNumber);
          }
        } catch (err) {
          console.warn("DHL shipment failed", err);
          dispatch(
            setNotifyMessage({
              notifyMessage:
                "Could not create DHL shipment. Please try again after updating the shipping info.",
              severity: "error",
            })
          );
        }
      }
  
      const response = await trigger({
        productId: product.ID,
        shippingAddressId: defaultLoc.ID,
        paymentMethod: selectedPayment,
        shipFee: shippingCost,
        deliveryMethod: deliType === "direct" ? 1 : 2,
        trackingNumber: trackingNumber || undefined,
      });
  
      if (!response?.success || !response.data) {
        throw new Error("Checkout failed");
      }
  
      const orderData = response.data;
  
      if (selectedPayment === "Paypal") {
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
      router.push(`/thanks?orderCode=${orderData.OrderCode ?? ""}`);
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
                ${product.Price.toFixed(2) || "0.00"}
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
                      } ${selectedRate.totalPrice[0].price
                        .toFixed(2)
                        .toLocaleString()}`
                    : "$0.00"}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center text-xl font-bold">
              <span className="text-white">Total</span>
              <span className="neo-gradient pixel-font">
                $
                {Number(
                  (product.Price || 0) +
                    (selectedRate &&
                    deliType === "direct" &&
                    selectedRate.totalPrice &&
                    selectedRate.totalPrice[0]
                      ? parseFloat(selectedRate.totalPrice[0].price)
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
                Secure payment with PayPal. Click "Checkout" button below to
                proceed to PayPal payment page.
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
    </>
  );
};

export default OrderSummary;

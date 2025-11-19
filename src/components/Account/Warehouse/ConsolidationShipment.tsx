"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/Common/Modal";
import { WarehouseItem } from "@/types/warehouse";
import { Location } from "@/types/location";
import Image from "next/image";
import axios from "axios";
import SelectAddress from "./SelectAddress";
import Loading from "@/components/UI/Loading";
import { DHLShipmentRequest } from "@/types/dhl";
import useSWRMutation from "swr/mutation";
import { getCountryCode } from "@/utils";

interface ConsolidationShipmentProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItems: WarehouseItem[];
  totalWeight: number;
  totalChargeableWeight: number;
  totalVolumetricWeight: number;
}

interface DHLRatesPayload {
  DestinationPostalCode: string;
  DestinationCountryCode: string;
  DestinationCityName: string;
  Weight: number;
  Length: number;
  Width: number;
  Height: number;
}

const postDHLRates = (url: string, { arg }: { arg: DHLRatesPayload }) =>
  axios.post(url, arg).then((res) => res.data);

const ConsolidationShipment: React.FC<ConsolidationShipmentProps> = ({
  isOpen,
  onClose,
  selectedItems,
  totalWeight,
  totalChargeableWeight,
  totalVolumetricWeight,
}) => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState<Location | null>(null);
  const [selectedRate, setSelectedRate] = useState<any>(null);
  const [selectedPayment, setSelectedPayment] = useState("COD");
  const [isProcessing, setIsProcessing] = useState(false);
  const [rates, setRates] = useState<any[]>([]);
  const [ratesLoading, setRatesLoading] = useState(false);
  const [ratesError, setRatesError] = useState<string | null>(null);

  const { trigger } = useSWRMutation("/api/dhl/rates", postDHLRates);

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

  useEffect(() => {
    const fetchRates = async () => {
      if (currentStep !== 3 || !selectedAddress) return;

      setSelectedRate(null);
      setRatesLoading(true);
      setRatesError(null);

      try {
        const calculateDimensions = () => {
          const itemsWithDimensions = selectedItems.filter(
            (item) => item.Dimensions
          );
          if (itemsWithDimensions.length > 0) {
            const dims =
              itemsWithDimensions[0].Dimensions.split("x").map(Number);
            if (dims.length === 3 && dims.every((d) => !isNaN(d) && d > 0)) {
              return { length: dims[0], width: dims[1], height: dims[2] };
            }
          }
          return { length: 30, width: 20, height: 10 };
        };

        const dimensions = calculateDimensions();
        // Thêm 0.2kg cho thùng giấy khi đựng hàng
        const BOX_WEIGHT = 0.2;
        const totalWeightWithBox = totalWeight + BOX_WEIGHT;
        const totalVolumetricWeightWithBox = totalVolumetricWeight + BOX_WEIGHT;
        const totalChargeableWeightWithBox =
          totalChargeableWeight > 0
            ? totalChargeableWeight + BOX_WEIGHT
            : Math.max(totalWeightWithBox, totalVolumetricWeightWithBox);

        const weight = totalChargeableWeightWithBox;

        const data = await trigger({
          DestinationPostalCode: selectedAddress.PostalCode,
          DestinationCountryCode: getCountryCode(selectedAddress.Country),
          DestinationCityName: selectedAddress.City || "",
          Weight: weight,
          Length: dimensions.length,
          Width: dimensions.width,
          Height: dimensions.height,
        });

        // API trả về object hoặc array, cần normalize thành array
        const normalizedRates = Array.isArray(data) ? data : data ? [data] : [];
        setRates(normalizedRates);
      } catch (err: any) {
        console.error("Failed to fetch rates:", err);
        setRatesError("Failed to fetch DHL shipping rates. Please try again.");
      } finally {
        setRatesLoading(false);
      }
    };

    fetchRates();
  }, [
    currentStep,
    selectedAddress,
    selectedItems,
    totalWeight,
    totalChargeableWeight,
    totalVolumetricWeight,
    trigger,
  ]);

  const handleStepChange = (step: number) => {
    setCurrentStep(step);
  };

  const handleSelect = (address: Location) => {
    setSelectedAddress(address);
  };

  const handleSelectRate = (rate: any) => {
    setSelectedRate(rate);
  };

  const handleCompletePayment = async () => {
    if (isProcessing) return;

    try {
      setIsProcessing(true);

      if (!selectedAddress) {
        alert("Please select a shipping address");
        setIsProcessing(false);
        return;
      }

      if (!selectedRate) {
        alert("Please select a shipping method");
        setIsProcessing(false);
        return;
      }

      const shippingCost =
        selectedRate && selectedRate.totalPrice && selectedRate.totalPrice[0]
          ? parseFloat(selectedRate.totalPrice[0].price)
          : 0;

      // Step 1: Create DHL Shipment to get tracking number
      const calculateDimensions = () => {
        const itemsWithDimensions = selectedItems.filter(
          (item) => item.Dimensions
        );
        if (itemsWithDimensions.length > 0) {
          const dims = itemsWithDimensions[0].Dimensions.split("x").map(Number);
          if (dims.length === 3 && dims.every((d) => !isNaN(d) && d > 0)) {
            return { length: dims[0], width: dims[1], height: dims[2] };
          }
        }
        return { length: 30, width: 20, height: 10 };
      };

      const dimensions = calculateDimensions();
      // Thêm 0.2kg cho thùng giấy khi đựng hàng
      const BOX_WEIGHT = 0.2;
      const totalWeightWithBox = totalWeight + BOX_WEIGHT;
      const totalVolumetricWeightWithBox = totalVolumetricWeight + BOX_WEIGHT;
      const totalChargeableWeightWithBox =
        totalChargeableWeight > 0
          ? totalChargeableWeight + BOX_WEIGHT
          : Math.max(totalWeightWithBox, totalVolumetricWeightWithBox);

      const weight = totalChargeableWeightWithBox;

      // Prepare DHL shipment request
      const receiverAddressLine2 =
        selectedAddress.Address2 && selectedAddress.Address2.trim().length > 0
          ? selectedAddress.Address2.trim()
          : "N/A";

      const dhlShipmentRequest: DHLShipmentRequest = {
        orderId: 0, // Will be set after combine-orders
        orderCode: selectedItems[0].OrderCode,
        receiver: {
          name: selectedAddress.FullName || selectedAddress.Address1, // Use full name or address line as name placeholder
          postalCode: selectedAddress.PostalCode,
          cityName: selectedAddress.City,
          countryCode: getCountryCode(selectedAddress.Country),
          addressLine1: selectedAddress.Address1,
          addressLine2: receiverAddressLine2,
          email: selectedAddress.Email || "customer@example.com",
          phone:
            selectedAddress.PhoneNumber ||
            selectedAddress.Phone ||
            "+84123456789",
        },
        packages: selectedItems.map((item) => ({
          productName: item.ProductName,
          description: item.ProductName,
          quantity: 1,
          unitPrice: 0, // Price will be calculated from warehouse items
          weight:
            (item.Weight || weight / selectedItems.length) +
            BOX_WEIGHT / selectedItems.length, // Chia đều box weight cho các items
          dimensions: dimensions,
        })),
        declaredValueCurrency:
          selectedRate?.totalPrice?.[0]?.priceCurrency || "USD",
        productCode: selectedRate?.productCode || "P",
      };

      // Create DHL shipment
      const dhlResponse = await axios.post(
        "/api/dhl/shipments",
        dhlShipmentRequest,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("DHL Response:", dhlResponse.data);

      const dhlPayload = dhlResponse.data?.Data ?? dhlResponse.data?.data ?? {};
      const isDhlSuccess =
        dhlResponse.data?.Success ?? dhlResponse.data?.success ?? false;
      const trackingNumber =
        dhlPayload.trackingNumber ?? dhlPayload.shipmentTrackingNumber ?? null;

      // Check success và tracking number (có thể là trackingNumber hoặc shipmentTrackingNumber)
      if (!isDhlSuccess || !trackingNumber) {
        alert("Failed to create DHL shipment. Please try again.");
        setIsProcessing(false);
        return;
      }

      console.log("Tracking Number:", trackingNumber);
      // Step 2: If PayPal, create PayPal order first to get payment link
      if (selectedPayment === "Paypal") {
        try {
          // Tạo referenceId với format CONSOL-{timestamp}-{firstOrderCode}|{trackingNumber} để backend có thể identify consolidation payment và lưu tracking number
          // Sử dụng dấu | để phân tách orderCode và trackingNumber vì orderCode có thể chứa dấu gạch ngang
          const timestamp = Date.now();
          const consolidationReferenceId = `CONSOL-${timestamp}-${selectedItems[0].OrderCode}|${trackingNumber}`;

          const paypalResponse = await axios.post(
            `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/create-paypal-order`,
            {
              Amount: parseFloat(shippingCost.toFixed(2)),
              UserId: 7, // TODO: Get from auth context
              ReferenceId: consolidationReferenceId, // Format: CONSOL-{timestamp}-{orderCode}-{trackingNumber}
              Description: `Consolidation shipment for ${selectedItems.length} items`,
            },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          // Backend trả về format: { Success: true, Data: { orderId, approveLink, referenceId } }
          const responseData =
            paypalResponse.data?.Data || paypalResponse.data?.data;
          if (responseData?.approveLink) {
            // Store data in sessionStorage to use after PayPal payment
            sessionStorage.setItem(
              "pendingConsolidation",
              JSON.stringify({
                warehouseItemIds: selectedItems.map((item) => item.ID),
                totalCombineShippingCost: shippingCost,
                trackingNumber: trackingNumber,
                shippingAddressId: selectedAddress.ID,
                paymentMethod: selectedPayment,
                paypalOrderId: responseData.orderId,
                paypalReferenceId: responseData.referenceId,
              })
            );

            // Redirect to PayPal
            window.location.href = responseData.approveLink;
            return;
          } else {
            alert("Failed to create PayPal payment link");
            setIsProcessing(false);
            return;
          }
        } catch (paypalErr: any) {
          console.error("PayPal order creation error:", paypalErr);
          alert(
            paypalErr.response?.data?.error || "Failed to create PayPal order"
          );
          setIsProcessing(false);
          return;
        }
      }

      // Step 3: For non-PayPal payments, combine orders directly
      // Store data in sessionStorage để xử lý sau (giống PayPal flow)
      sessionStorage.setItem(
        "pendingConsolidation",
        JSON.stringify({
          warehouseItemIds: selectedItems.map((item) => item.ID),
          totalCombineShippingCost: shippingCost,
          trackingNumber: trackingNumber,
          shippingAddressId: selectedAddress.ID,
          paymentMethod: selectedPayment,
        })
      );

      // Gọi API combine-orders
      const requestBody = {
        UserId: 7, // TODO: Get from auth context
        WarehouseItemIds: selectedItems.map((item) => item.ID),
        TotalCombineShippingCost: shippingCost,
        TrackingNumber: trackingNumber,
        ShippingAddressId: selectedAddress.ID,
        PaymentMethod: selectedPayment,
      };

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/combine-orders`,
        requestBody,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.data?.Success) {
        sessionStorage.removeItem("pendingConsolidation");
        alert(response.data?.Message || "Order creation failed");
        setIsProcessing(false);
        return;
      }

      // Xóa sessionStorage sau khi thành công
      sessionStorage.removeItem("pendingConsolidation");

      const orderData = response.data.Data;

      // Success - redirect to thank you page
      onClose();
      router.push(`/thanks?orderCode=${orderData.OrderCode ?? ""}`);
    } catch (err: any) {
      console.error("Checkout error:", err);
      alert(err.response?.data?.Message || "An error occurred during checkout");
      setIsProcessing(false);
    }
  };
  return (
    <Modal isOpen={isOpen}>
      <div className="w-full max-w-4xl bg-gray-900 border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-900 border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white pixel-font">
              Consolidation Shipment
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${currentStep === 1 ? "bg-cyan-500 text-black" : "bg-white/10 text-white/60"}`}
              >
                1. Review
              </div>
              <div className="w-8 h-px bg-white/20" />
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${currentStep === 2 ? "bg-cyan-500 text-black" : "bg-white/10 text-white/60"}`}
              >
                2. Address
              </div>
              <div className="w-8 h-px bg-white/20" />
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${currentStep === 3 ? "bg-cyan-500 text-black" : "bg-white/10 text-white/60"}`}
              >
                3. Shipping
              </div>
              <div className="w-8 h-px bg-white/20" />
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${currentStep === 4 ? "bg-cyan-500 text-black" : "bg-white/10 text-white/60"}`}
              >
                4. Payment
              </div>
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

        {/* Content */}

        {currentStep === 1 && (
          <div className="p-6 space-y-6">
            <div className="space-y-6">
              {/* Selected Items */}
              <div>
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
                  Selected Items ({selectedItems.length})
                </h3>

                <div className="space-y-3">
                  {selectedItems.map((item) => (
                    <div
                      key={item.ID}
                      className="bg-white/5 rounded-lg p-4 flex items-center gap-4"
                    >
                      <Image
                        src={item.ProductImage}
                        alt={item.ProductName}
                        width={64}
                        height={64}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-white line-clamp-2">
                          {item.ProductName}
                        </p>
                        <p className="text-sm text-white/60">
                          Order: {item.OrderCode} • Qty: 1
                        </p>
                        <p className="text-sm text-white/60">
                          Weight: {item.Weight?.toFixed(2) || 0} kg
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Weight Summary - đã bao gồm 0.2kg cho thùng giấy */}
              {(() => {
                const BOX_WEIGHT = 0.2;
                const totalWeightWithBox = totalWeight + BOX_WEIGHT;
                const totalVolumetricWeightWithBox =
                  totalVolumetricWeight + BOX_WEIGHT;
                const totalChargeableWeightWithBox =
                  totalChargeableWeight > 0
                    ? totalChargeableWeight + BOX_WEIGHT
                    : Math.max(
                        totalWeightWithBox,
                        totalVolumetricWeightWithBox
                      );

                return (
                  <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                    <h4 className="font-semibold text-cyan-300 mb-3">
                      Weight Summary
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-white/60">Actual Weight</p>
                        <p className="text-lg font-bold text-white">
                          {totalWeightWithBox.toFixed(2)} kg
                        </p>
                        <p className="text-xs text-white/40">
                          (+{BOX_WEIGHT}kg box)
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-white/60">
                          Volumetric Weight
                        </p>
                        <p className="text-lg font-bold text-white">
                          {totalVolumetricWeightWithBox.toFixed(2)} kg
                        </p>
                        <p className="text-xs text-white/40">
                          (+{BOX_WEIGHT}kg box)
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-white/60">
                          Chargeable Weight
                        </p>
                        <p className="text-lg font-bold text-cyan-400">
                          {totalChargeableWeightWithBox.toFixed(2)} kg
                        </p>
                        <p className="text-xs text-white/40">
                          (+{BOX_WEIGHT}kg box)
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-white/60 mt-3">
                      * Chargeable weight is the greater of actual weight and
                      volumetric weight (includes 0.2kg box weight)
                    </p>
                  </div>
                );
              })()}
            </div>
          </div>
        )}
        {currentStep === 2 && (
          <div className="p-6 space-y-6">
            <div className="space-y-6">
              <SelectAddress onSelect={handleSelect} />
            </div>
          </div>
        )}
        {currentStep === 3 && (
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

              {/* Selected Address Info */}
              {selectedAddress && (
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-sm text-white/60 mb-1">Shipping to:</p>
                  <p className="text-white font-medium">
                    {selectedAddress.Address1}
                    {selectedAddress.Address2 &&
                      `, ${selectedAddress.Address2}`}
                  </p>
                  <p className="text-sm text-white/70">
                    {selectedAddress.City}, {selectedAddress.State},{" "}
                    {selectedAddress.Country} {selectedAddress.PostalCode}
                  </p>
                </div>
              )}

              {/* Weight Summary - đã bao gồm 0.2kg cho thùng giấy */}
              {(() => {
                const BOX_WEIGHT = 0.2;
                const totalWeightWithBox = totalWeight + BOX_WEIGHT;
                const totalVolumetricWeightWithBox =
                  totalVolumetricWeight + BOX_WEIGHT;
                const totalChargeableWeightWithBox =
                  totalChargeableWeight > 0
                    ? totalChargeableWeight + BOX_WEIGHT
                    : Math.max(
                        totalWeightWithBox,
                        totalVolumetricWeightWithBox
                      );

                return (
                  <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                    <h4 className="font-semibold text-cyan-300 mb-3">
                      Shipment Details
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-white/60">Weight</p>
                        <p className="text-lg font-bold text-white">
                          {totalChargeableWeightWithBox.toFixed(2)} kg
                        </p>
                        <p className="text-xs text-white/40">
                          (+{BOX_WEIGHT}kg box)
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-white/60">Items</p>
                        <p className="text-lg font-bold text-white">
                          {selectedItems.length}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-white/60">Total Weight</p>
                        <p className="text-lg font-bold text-cyan-400">
                          {totalWeightWithBox.toFixed(2)} kg
                        </p>
                        <p className="text-xs text-white/40">
                          (+{BOX_WEIGHT}kg box)
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Shipping Rates */}
              {ratesLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
                  <span className="ml-3 text-white">
                    Loading shipping rates...
                  </span>
                </div>
              ) : ratesError ? (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <p className="text-red-400">{ratesError}</p>
                </div>
              ) : rates.length > 0 ? (
                <div className="space-y-3">
                  <h4 className="font-semibold text-white mb-3">
                    Available Shipping Options
                  </h4>
                  {rates.map((rate, index) => {
                    const isSelected =
                      selectedRate?.productCode === rate.productCode;
                    return (
                      <div
                        key={index}
                        className={`rounded-lg p-4 border transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-cyan-500/20 border-cyan-400"
                            : "bg-white/5 border-white/10 hover:border-cyan-400/50"
                        }`}
                        onClick={() => handleSelectRate(rate)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                                  isSelected
                                    ? "border-cyan-400"
                                    : "border-white/30"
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
                                {rate.deliveryCapabilities
                                  ?.estimatedDeliveryDateAndTime && (
                                  <p className="text-sm text-white/60 mt-1">
                                    Estimated delivery:{" "}
                                    {new Date(
                                      rate.deliveryCapabilities.estimatedDeliveryDateAndTime
                                    ).toLocaleDateString()}
                                  </p>
                                )}
                                {rate.deliveryCapabilities
                                  ?.totalTransitDays && (
                                  <p className="text-xs text-white/50 mt-1">
                                    Transit time:{" "}
                                    {rate.deliveryCapabilities.totalTransitDays}{" "}
                                    days
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            {rate.totalPrice && rate.totalPrice.length > 0 ? (
                              <p className="text-xl font-bold text-cyan-400">
                                {rate.totalPrice[0].priceCurrency}{" "}
                                {rate.totalPrice[0].price.toFixed(2)}
                              </p>
                            ) : (
                              <p className="text-sm text-white/60">
                                Price on request
                              </p>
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
                    No shipping rates available. Please check your address and
                    try again.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
        {currentStep === 4 && (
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

              {/* Selected Shipping Method */}
              {selectedRate && (
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <h4 className="font-semibold text-white mb-3">
                    Shipping Method
                  </h4>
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
                    {selectedRate.totalPrice &&
                      selectedRate.totalPrice.length > 0 && (
                        <p className="text-xl font-bold text-cyan-400">
                          {selectedRate.totalPrice[0].priceCurrency}{" "}
                          {selectedRate.totalPrice[0].price.toFixed(2)}
                        </p>
                      )}
                  </div>
                </div>
              )}

              {/* Selected Address */}
              {selectedAddress && (
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <h4 className="font-semibold text-white mb-3">
                    Delivery Address
                  </h4>
                  <p className="text-white">
                    {selectedAddress.Address1}
                    {selectedAddress.Address2 &&
                      `, ${selectedAddress.Address2}`}
                  </p>
                  <p className="text-sm text-white/70">
                    {selectedAddress.City}, {selectedAddress.State},{" "}
                    {selectedAddress.Country} {selectedAddress.PostalCode}
                  </p>
                </div>
              )}

              {/* Items Summary */}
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
                          {item.ProductName}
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

              {/* Total Summary */}
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-cyan-300 mb-3">
                  Total Summary
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-white">
                    <span>Subtotal ({selectedItems.length} items):</span>
                    <span>{totalWeight.toFixed(2)} kg</span>
                  </div>
                  {selectedRate?.totalPrice &&
                    selectedRate.totalPrice.length > 0 && (
                      <div className="flex justify-between text-white">
                        <span>Shipping:</span>
                        <span className="text-cyan-400">
                          {selectedRate.totalPrice[0].priceCurrency}{" "}
                          {selectedRate.totalPrice[0].price.toFixed(2)}
                        </span>
                      </div>
                    )}
                  <div className="border-t border-white/20 pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold text-white">
                        Total:
                      </span>
                      <span className="text-xl font-bold text-cyan-400">
                        {selectedRate?.totalPrice &&
                        selectedRate.totalPrice.length > 0
                          ? `${selectedRate.totalPrice[0].priceCurrency} ${selectedRate.totalPrice[0].price.toFixed(2)}`
                          : "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method Selection */}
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
                        <div className="text-xs text-white/60">
                          {description}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedPayment === "Paypal" && (
                  <div className="rounded-lg border border-yellow-400/40 bg-yellow-500/10 p-3 text-sm text-white/80">
                    Secure payment with PayPal. Click "Complete Payment" button
                    below to proceed to PayPal payment page.
                  </div>
                )}

                {selectedPayment === "CreditCard" && (
                  <div className="space-y-3">
                    <div className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 p-3 text-sm text-white/80">
                      Online payments support 3D Secure. Enter the one-time code
                      on the next screen to confirm your payment.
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
        )}

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-900 border-t border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Back button */}
            {currentStep > 1 && (
              <button
                onClick={() => handleStepChange(currentStep - 1)}
                className="px-6 py-3 border border-white/20 rounded-lg text-white hover:bg-white/10 transition-colors"
              >
                Back
              </button>
            )}
          </div>

          <button
            disabled={
              (currentStep === 1 && selectedItems.length === 0) ||
              (currentStep === 2 && !selectedAddress) ||
              (currentStep === 3 && (!selectedRate || rates.length === 0)) ||
              (currentStep === 4 && isProcessing)
            }
            onClick={() => {
              if (currentStep < 4) {
                handleStepChange(currentStep + 1);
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

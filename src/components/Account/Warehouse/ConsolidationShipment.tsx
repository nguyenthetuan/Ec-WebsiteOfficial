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
import { Package, X } from "lucide-react";
import useSWRMutation from "swr/mutation";

interface ConsolidationShipmentProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItems: WarehouseItem[];
}

const post = async (url: string, { arg }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

const ConsolidationShipment: React.FC<ConsolidationShipmentProps> = ({
  isOpen,
  onClose,
  selectedItems,
}) => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState<Location | null>(null);
  const [selectedRate, setSelectedRate] = useState<any>(null);
  const [selectedPayment, setSelectedPayment] = useState("COD");
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    data: ratesData,
    trigger: ratesTrigger,
    isMutating: ratesIsMutating,
    error: ratesError,
  } = useSWRMutation("/api/dhl/rates", post);

  const totalWeight = selectedItems.reduce(
    (sum, item) => sum + (item.Weight || 0),
    0
  );
  const totalChargeableWeight = selectedItems.reduce(
    (sum, item) => sum + (item.ChargeableWeight || 0),
    0
  );
  // Volumetric weight calculation: for now, using max of weight and chargeable weight
  const totalVolumetricWeight = Math.max(totalWeight, totalChargeableWeight);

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
    if (currentStep === 3 && selectedAddress) {
      setSelectedRate(null);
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
      const weight =
        totalChargeableWeight > 0
          ? totalChargeableWeight
          : Math.max(totalWeight, totalVolumetricWeight);

      ratesTrigger({
        DestinationPostalCode: selectedAddress.PostalCode,
        DestinationCountryCode: getCountryCode(selectedAddress.Country),
        DestinationCityName: selectedAddress.City || "",
        Weight: weight,
        Length: dimensions.length,
        Width: dimensions.width,
        Height: dimensions.height,
      });
    }
  }, [currentStep, selectedAddress]);

  const getCountryCode = (country: string): string => {
    const countryMap: Record<string, string> = {
      Vietnam: "VN",
      "United States": "US",
      Japan: "JP",
      China: "CN",
      "South Korea": "KR",
    };
    return countryMap[country] || "VN";
  };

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
      const weight =
        totalChargeableWeight > 0
          ? totalChargeableWeight
          : Math.max(totalWeight, totalVolumetricWeight);

      // Generate order code for DHL shipment
      const orderCode = `CONSOL-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)
        .toUpperCase()}`;

      // Prepare DHL shipment request
      const dhlShipmentRequest: DHLShipmentRequest = {
        orderId: 0, // Will be set after combine-orders
        orderCode: orderCode,
        receiver: {
          name: selectedAddress.Address1, // Use address line as name placeholder
          postalCode: selectedAddress.PostalCode,
          cityName: selectedAddress.City,
          countryCode: getCountryCode(selectedAddress.Country),
          addressLine1:
            selectedAddress.Address1 +
            (selectedAddress.Address2 ? `, ${selectedAddress.Address2}` : ""),
          email: "customer@example.com", // TODO: Get from user context
          phone: "+84123456789", // TODO: Get from user context
        },
        packages: selectedItems.map((item) => ({
          productName: item.ProductName,
          description: item.ProductName,
          quantity: 1,
          unitPrice: 0, // Price will be calculated from warehouse items
          weight: item.Weight || weight / selectedItems.length,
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

      if (!dhlResponse.data?.shipmentTrackingNumber) {
        alert("Failed to create DHL shipment. Please try again.");
        setIsProcessing(false);
        return;
      }

      const trackingNumber = dhlResponse.data.shipmentTrackingNumber;

      // Step 2: If PayPal, create PayPal order first to get payment link
      if (selectedPayment === "Paypal") {
        try {
          const paypalResponse = await axios.post(
            `${process.env.NEXT_PUBLIC_BASE_URL}/api/PayPal/create-order`,
            {
              amount: shippingCost.toFixed(2),
              userId: 1, // TODO: Get from auth context
              referenceId: `CONSOL-${Date.now()}-${trackingNumber}`, // Include tracking number in reference
            },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          if (paypalResponse.data?.approveLink) {
            // Store data in sessionStorage to use after PayPal payment
            sessionStorage.setItem(
              "pendingConsolidation",
              JSON.stringify({
                warehouseItemIds: selectedItems.map((item) => item.ID),
                totalCombineShippingCost: shippingCost,
                trackingNumber: trackingNumber,
                shippingAddressId: selectedAddress.ID,
                paymentMethod: selectedPayment,
                paypalOrderId: paypalResponse.data.orderId,
                paypalReferenceId: paypalResponse.data.referenceId,
              })
            );

            // Redirect to PayPal
            window.location.href = paypalResponse.data.approveLink;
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
      const requestBody = {
        UserId: 1, // TODO: Get from auth context
        WarehouseItemIds: selectedItems.map((item) => item.ID),
        TotalCombineShippingCost: shippingCost,
        TrackingNumber: trackingNumber, // Real tracking number from DHL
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
        alert(response.data?.Message || "Order creation failed");
        setIsProcessing(false);
        return;
      }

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

  const handleOnClose = () => {
    setCurrentStep(1);
    onClose();
  };

  useEffect(() => {
    console.log("RATES DATA: ", ratesData);
  }, [ratesData]);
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
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  currentStep === 1
                    ? "bg-cyan-500 text-black"
                    : "bg-white/10 text-white/60"
                }`}
              >
                1. Review
              </div>
              <div className="w-8 h-px bg-white/20" />
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  currentStep === 2
                    ? "bg-cyan-500 text-black"
                    : "bg-white/10 text-white/60"
                }`}
              >
                2. Address
              </div>
              <div className="w-8 h-px bg-white/20" />
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  currentStep === 3
                    ? "bg-cyan-500 text-black"
                    : "bg-white/10 text-white/60"
                }`}
              >
                3. Shipping
              </div>
              <div className="w-8 h-px bg-white/20" />
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  currentStep === 4
                    ? "bg-cyan-500 text-black"
                    : "bg-white/10 text-white/60"
                }`}
              >
                4. Payment
              </div>
            </div>
          </div>
          <button
            onClick={handleOnClose}
            className="text-white/60 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}

        {currentStep === 1 && (
          <div className="p-6 space-y-6">
            <div className="space-y-6">
              {/* Selected Items */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Package className="w-6 h-6 text-cyan-400" />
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

              {/* Weight Summary */}
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-cyan-300 mb-3">
                  Weight Summary
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-white/60">Actual Weight</p>
                    <p className="text-lg font-bold text-white">
                      {totalWeight.toFixed(2)} kg
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/60">Volumetric Weight</p>
                    <p className="text-lg font-bold text-white">
                      {totalVolumetricWeight.toFixed(2)} kg
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/60">Chargeable Weight</p>
                    <p className="text-lg font-bold text-cyan-400">
                      {totalChargeableWeight.toFixed(2)} kg
                    </p>
                  </div>
                </div>
                <p className="text-xs text-white/60 mt-3">
                  * Chargeable weight is the greater of actual weight and
                  volumetric weight
                </p>
              </div>
            </div>
          </div>
        )}
        {currentStep === 2 && (
          <div className="p-6 space-y-6">
            <div className="space-y-6">
              <SelectAddress
                onSelect={handleSelect}
                selectedAddressId={selectedAddress?.ID || null}
              />
            </div>
          </div>
        )}
        {currentStep === 3 && (
          <div className="p-6 space-y-6">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Package className="w-6 h-6 text-cyan-400" />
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

              {/* Weight Summary */}
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-cyan-300 mb-3">
                  Shipment Details
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-white/60">Weight</p>
                    <p className="text-lg font-bold text-white">
                      {totalChargeableWeight > 0
                        ? totalChargeableWeight.toFixed(2)
                        : Math.max(totalWeight, totalVolumetricWeight).toFixed(
                            2
                          )}
                      kg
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
                      {totalWeight.toFixed(2)} kg
                    </p>
                  </div>
                </div>
              </div>

              {/* Shipping Rates */}
              {ratesIsMutating ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
                  <span className="ml-3 text-white">
                    Loading shipping rates...
                  </span>
                </div>
              ) : ratesError ? (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <p className="text-red-400">Failed to get shipping method</p>
                </div>
              ) : ratesData ? (
                <div className="space-y-3">
                  <h4 className="font-semibold text-white mb-3">
                    Available Shipping Options
                  </h4>
                  {ratesData.map((rate, index) => {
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
                          ? `${
                              selectedRate.totalPrice[0].priceCurrency
                            } ${selectedRate.totalPrice[0].price.toFixed(2)}`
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
          {currentStep !== 1 ? (
            <button
              onClick={() => setCurrentStep((prev) => prev - 1)}
              className="px-6 py-3 border border-white/20 rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}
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

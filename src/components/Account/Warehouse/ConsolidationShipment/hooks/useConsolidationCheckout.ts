import { useCallback, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Location } from "@/types/location";
import { WarehouseItem } from "@/types/warehouse";
import { DHLShipmentRequest } from "@/types/dhl";
import { getCountryCode } from "@/utils";
import { BOX_WEIGHT, paymentOptions } from "../constants";
import {
  calculateDimensions,
  getWeightSummary,
  DHLRate,
} from "../utils";

type PaymentMethod = (typeof paymentOptions)[number]["key"];

type UseConsolidationCheckoutParams = {
  selectedAddress: Location | null;
  selectedRate: DHLRate | null;
  selectedItems: WarehouseItem[];
  selectedPayment: PaymentMethod;
  onClose: () => void;
  totalWeight: number;
  totalChargeableWeight: number;
  totalVolumetricWeight: number;
};

export const useConsolidationCheckout = ({
  selectedAddress,
  selectedRate,
  selectedItems,
  selectedPayment,
  onClose,
  totalWeight,
  totalChargeableWeight,
  totalVolumetricWeight,
}: UseConsolidationCheckoutParams) => {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCompletePayment = useCallback(async () => {
    if (isProcessing) return;

    try {
      setIsProcessing(true);

      if (!selectedAddress) {
        window.alert("Please select a shipping address");
        setIsProcessing(false);
        return;
      }

      if (!selectedRate) {
        window.alert("Please select a shipping method");
        setIsProcessing(false);
        return;
      }

      const { totalWeightWithBox, totalChargeableWeightWithBox } =
        getWeightSummary(totalWeight, totalChargeableWeight, totalVolumetricWeight);

      const shippingCost = Number(selectedRate.totalPrice?.[0]?.price ?? 0);
      const shippingCurrency =
        selectedRate.totalPrice?.[0]?.priceCurrency ?? "USD";

      const dimensions = calculateDimensions(selectedItems);

      const receiverAddressLine2 =
        selectedAddress.Address2 && selectedAddress.Address2.trim().length > 0
          ? selectedAddress.Address2.trim()
          : "N/A";

      const itemsCount = Math.max(selectedItems.length, 1);
      const boxWeightPerItem = BOX_WEIGHT / itemsCount;
      const perItemWeight =
        totalChargeableWeightWithBox > 0
          ? totalChargeableWeightWithBox / itemsCount
          : totalWeightWithBox / itemsCount;

      const dhlShipmentRequest: DHLShipmentRequest = {
        orderId: 0,
        orderCode: selectedItems[0].OrderCode,
        receiver: {
          name: selectedAddress.FullName || selectedAddress.Address1,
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
          unitPrice: 0,
          weight: (item.Weight || perItemWeight) + boxWeightPerItem,
          dimensions,
        })),
        declaredValueCurrency: shippingCurrency,
        productCode: selectedRate.productCode || "P",
      };

      const dhlResponse = await axios.post("/api/dhl/shipments", dhlShipmentRequest, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      const dhlPayload = dhlResponse.data?.Data ?? dhlResponse.data?.data ?? {};
      const isDhlSuccess =
        dhlResponse.data?.Success ?? dhlResponse.data?.success ?? false;
      const trackingNumber =
        dhlPayload.trackingNumber ?? dhlPayload.shipmentTrackingNumber ?? null;

      if (!isDhlSuccess || !trackingNumber) {
        window.alert("Failed to create DHL shipment. Please try again.");
        setIsProcessing(false);
        return;
      }

      if (selectedPayment === "Paypal") {
        const timestamp = Date.now();
        const consolidationReferenceId = `CONSOL-${timestamp}-${selectedItems[0].OrderCode}|${trackingNumber}`;

        const paypalResponse = await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/create-paypal-order`,
          {
            Amount: parseFloat(shippingCost.toFixed(2)),
            UserId: localStorage.getItem("userId"),
            ReferenceId: consolidationReferenceId,
            Description: `Consolidation shipment for ${selectedItems.length} items`,
            Currency: shippingCurrency,
            ShippingAddressId: selectedAddress.ID,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const responseData =
          paypalResponse.data?.Data || paypalResponse.data?.data;
        if (responseData?.approveLink) {
          sessionStorage.setItem(
            "pendingConsolidation",
            JSON.stringify({
              warehouseItemIds: selectedItems.map((item) => item.ID),
              totalCombineShippingCost: shippingCost,
              trackingNumber,
              shippingAddressId: selectedAddress.ID,
              paymentMethod: selectedPayment,
              paypalOrderId: responseData.orderId,
              paypalReferenceId: responseData.referenceId,
            })
          );

          window.location.href = responseData.approveLink;
          return;
        } else {
          window.alert("Failed to create PayPal payment link");
          setIsProcessing(false);
          return;
        }
      }

      sessionStorage.setItem(
        "pendingConsolidation",
        JSON.stringify({
          warehouseItemIds: selectedItems.map((item) => item.ID),
          totalCombineShippingCost: shippingCost,
          trackingNumber,
          shippingAddressId: selectedAddress.ID,
          paymentMethod: selectedPayment,
        })
      );

      const requestBody = {
        UserId: localStorage.getItem(" UserId"),
        WarehouseItemIds: selectedItems.map((item) => item.ID),
        TotalCombineShippingCost: shippingCost,
        TrackingNumber: trackingNumber,
        ShippingAddressId: selectedAddress.ID,
        PaymentMethod: selectedPayment,
        Currency: shippingCurrency,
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
        window.alert(response.data?.Message || "Order creation failed");
        return;
      }

      sessionStorage.removeItem("pendingConsolidation");

      const orderData = response.data.Data;
      onClose();
      router.push(`/thanks?orderCode=${orderData?.OrderCode ?? ""}`);
    } catch (error: any) {
      console.error("Checkout error:", error);
      window.alert(error?.response?.data?.Message || "An error occurred during checkout");
    } finally {
      setIsProcessing(false);
    }
  }, [
    isProcessing,
    onClose,
    router,
    selectedAddress,
    selectedItems,
    selectedPayment,
    selectedRate,
    totalChargeableWeight,
    totalVolumetricWeight,
    totalWeight,
  ]);

  return { handleCompletePayment, isProcessing };
};


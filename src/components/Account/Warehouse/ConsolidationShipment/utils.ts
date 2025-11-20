import { WarehouseItem } from "@/types/warehouse";
import { BOX_WEIGHT, DEFAULT_JPY_TO_USD_RATE } from "./constants";

export type DHLRate = {
  productName?: string;
  productCode?: string;
  deliveryCapabilities?: {
    estimatedDeliveryDateAndTime?: string;
    totalTransitDays?: number;
  };
  totalPrice?: Array<{
    priceCurrency?: string;
    price: number;
    [key: string]: any;
  }>;
  [key: string]: any;
};

export type WeightSummary = {
  totalWeightWithBox: number;
  totalVolumetricWeightWithBox: number;
  totalChargeableWeightWithBox: number;
};

export const calculateDimensions = (selectedItems: WarehouseItem[]) => {
  const itemsWithDimensions = selectedItems.filter((item) => item.Dimensions);
  if (itemsWithDimensions.length > 0) {
    const dims = itemsWithDimensions[0].Dimensions.split("x").map(Number);
    if (dims.length === 3 && dims.every((d) => !isNaN(d) && d > 0)) {
      return { length: dims[0], width: dims[1], height: dims[2] };
    }
  }

  return { length: 30, width: 20, height: 10 };
};

export const getWeightSummary = (
  totalWeight: number,
  totalChargeableWeight: number,
  totalVolumetricWeight: number
): WeightSummary => {
  const totalWeightWithBox = totalWeight + BOX_WEIGHT;
  const totalVolumetricWeightWithBox = totalVolumetricWeight + BOX_WEIGHT;
  const totalChargeableWeightWithBox =
    totalChargeableWeight > 0
      ? totalChargeableWeight + BOX_WEIGHT
      : Math.max(totalWeightWithBox, totalVolumetricWeightWithBox);

  return {
    totalWeightWithBox,
    totalVolumetricWeightWithBox,
    totalChargeableWeightWithBox,
  };
};

export const normalizeRates = (
  rates: any[],
  conversionRate: number = DEFAULT_JPY_TO_USD_RATE
): DHLRate[] => {
  return rates.map((rate) => {
    const totalPrice = (rate?.totalPrice ?? []).map((priceInfo: any) => {
      if (!priceInfo) return priceInfo;

      const originalPrice = Number(priceInfo.price ?? 0);
      const originalCurrency = (priceInfo.priceCurrency || "USD").toUpperCase();
      const shouldConvert =
        originalCurrency !== "USD" && conversionRate > 0 && !isNaN(originalPrice);

      const convertedPrice = shouldConvert
        ? Number((originalPrice * conversionRate).toFixed(2))
        : originalPrice;

      return {
        ...priceInfo,
        originalPrice,
        originalCurrency,
        price: convertedPrice,
        priceCurrency: shouldConvert ? "USD" : priceInfo.priceCurrency ?? "USD",
      };
    });

    return {
      ...rate,
      totalPrice,
    };
  });
};


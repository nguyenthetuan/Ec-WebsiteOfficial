import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import useSWRMutation from "swr/mutation";
import { Location } from "@/types/location";
import { WarehouseItem } from "@/types/warehouse";
import { getCountryCode } from "@/utils";
import {
  calculateDimensions,
  getWeightSummary,
  normalizeRates,
  DHLRate,
} from "../utils";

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

type UseDHLRatesParams = {
  currentStep: number;
  selectedItems: WarehouseItem[];
  selectedAddress: Location | null;
  totalWeight: number;
  totalChargeableWeight: number;
  totalVolumetricWeight: number;
};

export const useDHLRates = ({
  currentStep,
  selectedItems,
  selectedAddress,
  totalWeight,
  totalChargeableWeight,
  totalVolumetricWeight,
}: UseDHLRatesParams) => {
  const [rates, setRates] = useState<DHLRate[]>([]);
  const [ratesError, setRatesError] = useState<string | null>(null);

  const { trigger, isMutating } = useSWRMutation("/api/dhl/rates", postDHLRates);

  const shouldFetchRates =
    currentStep === 3 && !!selectedAddress && selectedItems.length > 0;

  const fetchRates = useCallback(async () => {
    if (!selectedAddress || selectedItems.length === 0) return;

    setRates([]);
    setRatesError(null);

    try {
      const dimensions = calculateDimensions(selectedItems);
      const { totalChargeableWeightWithBox } = getWeightSummary(
        totalWeight,
        totalChargeableWeight,
        totalVolumetricWeight
      );

      const payload: DHLRatesPayload = {
        DestinationPostalCode: selectedAddress.PostalCode,
        DestinationCountryCode: getCountryCode(selectedAddress.Country),
        DestinationCityName: selectedAddress.City || "",
        Weight: totalChargeableWeightWithBox,
        Length: dimensions.length,
        Width: dimensions.width,
        Height: dimensions.height,
      };

      const response = await trigger(payload);
      const rawRates = Array.isArray(response) ? response : response ? [response] : [];
      setRates(normalizeRates(rawRates));
    } catch (error: any) {
      console.error("Failed to fetch rates:", error);
      setRatesError(
        error?.response?.data?.Message ||
          "Failed to fetch DHL shipping rates. Please try again."
      );
    }
  }, [
    selectedAddress,
    selectedItems,
    totalChargeableWeight,
    totalVolumetricWeight,
    totalWeight,
    trigger,
  ]);

  useEffect(() => {
    if (!shouldFetchRates) return;
    fetchRates();
  }, [fetchRates, shouldFetchRates]);

  return {
    rates,
    ratesLoading: isMutating,
    ratesError,
    refetchRates: fetchRates,
  };
};


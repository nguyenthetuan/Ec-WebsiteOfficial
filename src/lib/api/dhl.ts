import request from "@/service/request";
import { ApiResponse } from "@/types/api";
import { DHLRateRequest, DHLShipmentRequest } from "@/types/dhl";

const BASE_PATH = "/api/DHL";

export async function getDHLRates(params: DHLRateRequest) {
  return await request.get(`${BASE_PATH}/rates`, params);
}

export async function createDHLShipment(data: DHLShipmentRequest) {
  const response = await request.post<ApiResponse<any>>(
    `${BASE_PATH}/shipments`,
    data
  );
  return response?.Data ?? response;
}

export async function getDHLTracking(trackingNumber: string) {
  return await request.get(`${BASE_PATH}/tracking/${trackingNumber}`);
}
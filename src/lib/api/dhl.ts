import request from "@/service/request";
import { DHLRatesBody, DHLShipmentRequest } from "@/types/dhl";
import { ApiResponse } from "./helpers";

const BASE_PATH = "/api/DHL";

export const getDHLRates = async (body: DHLRatesBody) => {
  return await request.post<ApiResponse<any>>(`${BASE_PATH}/rates`, body);
};

export const createDHLShipment = async (body: DHLShipmentRequest) => {
  return await request.post<ApiResponse<any>>(`${BASE_PATH}/shipments`, body);
};

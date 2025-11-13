import { Checkout, OrderData } from "@/types/order";
import { ApiResponse } from "./helpers";
import request from "@/service/request";
import { CombineOrdersBody, CombineOrdersResponse } from "@/types/warehouse";

const BASE_PATH = "/api/OrderWarehouse";

export async function createOrder(orderDetail: Checkout) {
  const formData = new FormData();

  Object.entries(orderDetail).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (value instanceof File) {
      formData.append(key, value);
    } else if (Array.isArray(value)) {
      value.forEach((v) => formData.append(`${key}[]`, String(v)));
    } else if (typeof value === "object") {
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, String(value));
    }
  });

  return await request.post<ApiResponse<OrderData>>(
    `${BASE_PATH}/createOrder`,
    formData
  );
}

export async function combineOrders(body: CombineOrdersBody) {
  return await request.post<ApiResponse<CombineOrdersResponse>>(
    `${BASE_PATH}/combine-orders`,
    body
  );
}

import request from "@/service/request";
import { ApiResponse } from "@/types/api";
import {
  OrderDetailResponse,
  OrderListItem,
  OrderWithProductsResponse,
  OrderByUserParams,
} from "@/types/order";

const BASE_PATH = "/api/Order";

export async function getOrderDetail(id: string) {
  console.log("ID: ", id);
  return await request.get<OrderDetailResponse>(
    `${BASE_PATH}/getOrderDetail?orderId=${id}`
  );
}

export async function getOrdersByUserId(params: OrderByUserParams) {
  return await request.get<OrderListItem[]>(
    `${BASE_PATH}/getOrdersByUser`,
    params
  );
}

export async function getOrderByCode(orderCode: string) {
  return await request.get<ApiResponse<OrderWithProductsResponse>>(
    `${BASE_PATH}/GetOrderByCode/${orderCode}`
  );
}

export async function updateTracking(
  orderId: string | number,
  trackingNumber: string
) {
  return await request.post<ApiResponse<any>>(`${BASE_PATH}/updateTracking`, {
    orderId,
    trackingNumber,
  });
}

export async function clearCustomerNote(orderId: string | number) {
  return await request.post<ApiResponse<any>>(
    `${BASE_PATH}/ClearCustomerNote/${orderId}`
  );
}

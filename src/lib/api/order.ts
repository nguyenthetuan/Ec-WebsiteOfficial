import request from "@/service/request";
import { ApiResponse } from "@/types/api";
import { OrderData, OrderDetail, OrderDetailResponse, OrderListItem } from "@/types/order";

const BASE_PATH = "/api/Order";

export async function getOrderDetail(id: string) {
  return await request.get<OrderDetailResponse>(
    `${BASE_PATH}/getOrderDetail?orderId=${id}`,
    60
  );
}


export async function getOrdersByUserId(userId: number) {
  return await request.get<OrderListItem[]>(
    `${BASE_PATH}/getOrdersByUser?userId=${userId}`,
    120
  );
}

export async function createOrder(orderDetail: OrderDetail) {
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

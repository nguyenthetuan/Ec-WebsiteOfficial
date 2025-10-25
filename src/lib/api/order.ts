import request from "@/service/request";
import { ApiResponse } from "@/types/api";

export interface OrderDetail {
  userId: number;
  shippingAddressId: number;
  paymentMethod: string;
  deliveryMethod: number;
  [key: string]: any;
}

export interface OrderData {
  OrderId: number;
  OrderCode: string;
  TotalAmount: number;
  ShippingFee: number;
  GrandTotal: number;
  PaymentMethod: string;
}

export interface OrderListItem {
  ID: number;
  OrderCode: string;
  Status: number;
  PaymentStatus: number;
  PaymentMethod: string;
  TotalAmount: number;
  ShippingFee: number;
  GrandTotal: number;
  CreatedDate: string;
}

export interface OrderDetailResponse {
  Order: {
    ID: number;
    OrderCode: string;
    UserId: number;
    Status: number;
    PaymentStatus: number;
    PaymentMethod: string;
    TotalAmount: number;
    ShippingFee: number;
    GrandTotal: number;
    Currency: string;
    ShippingAddressId: number;
    ShippingMethod: string;
    CreatedDate: string;
    ModifiedDate: string;
  };
  Products: Array<{
    ID: number;
    OrderId: number;
    ProductId: number;
    Quantity: number;
    UnitPrice: number;
    TotalPrice: number;
    ProductName: string;
    ProductImage: string;
    CreatedDate: string;
  }>;
}

const BASE_PATH = "/api/Order";

export async function getOrderDetail(id: string) {
  return await request.get<OrderDetailResponse>(
    `${BASE_PATH}/getOrderDetail?orderId=${id}`,
    60
  );
}

/**
 * 🧾 Get all orders for a specific user
 * Cached for 2 minutes (120 seconds)
 */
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

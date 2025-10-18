import request from "@/service/request";
import { ApiResponse } from "@/types/api";
// import { OrderData } from "@/types/order";

// Define your data types
export interface OrderDetail {
  userId: number;
  shippingAddressId: number;
  paymentMethod: string;
  [key: string]: any; // allow flexibility for optional fields (like coupon, note, etc.)
}

export interface OrderData {
  OrderId: string;
  Status: string;
  CreatedAt: string;
  TotalAmount: number;
  Items: any[];
}

const BASE_PATH = "/api/Order";

/**
 * 🧩 Get a single order detail by ID
 * Uses ISR (revalidate every 60s) via Next.js caching-friendly request
 */
export async function getOrderDetail(id: string) {
  // For SSG/ISR data, we can still use request.getWithRevalidate
  return await request.get<OrderData>(
    `${BASE_PATH}/getOrderDetail?orderId=${id}`,
    60
  );
}

/**
 * 🧾 Get all orders for a specific user
 * Cached for 2 minutes (120 seconds)
 */
export async function getOrdersByUserId(userId: number) {
  return await request.get<OrderData[]>(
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

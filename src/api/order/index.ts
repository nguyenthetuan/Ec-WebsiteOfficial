import request from "@/service/request";
import { headers } from "next/headers";

export interface OrderDetail {
  userId: number;
  shippingAddressId: number;
  paymentMethod: string;
}

export const createOrder = async (orderDetail: OrderDetail) => {
  const formData = new FormData();

  // Convert object fields to FormData
  Object.entries(orderDetail).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (value instanceof File) {
      formData.append(key, value);
    } else if (Array.isArray(value)) {
      // If it's an array (like IDs), append each value
      value.forEach((v) => formData.append(`${key}[]`, String(v)));
    } else if (typeof value === "object") {
      // If it's an object, convert to JSON
      formData.append(key, JSON.stringify(value));
    } else {
      // Primitives
      formData.append(key, String(value));
    }
  });

  const response = await request.post("/api/Order/createOrder", formData);

  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to create order. Please try again"
    );
  }

  return result;
};

export const getOrderDetail = async (id: number) => {
  const response = await request.get("/api/Order/getOrderDetail", {
    orderId: id,
  });

  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to create order. Please try again"
    );
  }

  return result;
};

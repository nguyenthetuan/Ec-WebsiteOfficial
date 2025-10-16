import { handleApiResponse } from "./helpers";

const BASE_URL = `${process.env.NEXT_PUBLIC_BASE_URL}api/Order`;

export interface OrderDetail {
  userId: number;
  shippingAddressId: number;
  paymentMethod: string;
}

export async function getOrderDetail(id: string) {
  const res = await fetch(`${BASE_URL}/getOrderDetail?orderId=${id}`, {
    next: { revalidate: 60 },
    cache: "force-cache",
  });

  return await handleApiResponse(res);
}

export async function getOrdersByUserId(userId: number) {
  const res = await fetch(`${BASE_URL}/getOrdersByUser?userId=${userId}`, {
    next: { revalidate: 120 },
    cache: "force-cache",
  });

  return await handleApiResponse(res);
}

export async function createOrder(orderDetail: OrderDetail) {
  const formData = new FormData();

  // Convert object fields to FormData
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

  // ✅ DO NOT manually set Content-Type
  const res = await fetch(`${BASE_URL}/createOrder`, {
    method: "POST",
    body: formData,
  });

  return await handleApiResponse(res);
}

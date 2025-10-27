import request from "@/service/request";
import { PayPalCaptureResponse, PayPalOrderRequest, PayPalOrderResponse } from "@/types/paypal";

const BASE_PATH = "/api/PayPal";

export async function createPayPalOrder(orderData: PayPalOrderRequest) {
  return await request.post<PayPalOrderResponse>(
    `${BASE_PATH}/create-order`,
    orderData
  );
}

export async function capturePayPalOrder(orderId: string) {
  return await request.post<PayPalCaptureResponse>(
    `${BASE_PATH}/capture-order/${orderId}`
  );
}

export async function getPayPalOrderDetails(orderId: string) {
  return await request.get<PayPalCaptureResponse>(
    `${BASE_PATH}/order-details/${orderId}`
  );
}

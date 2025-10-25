import request from "@/service/request";
import { ApiResponse } from "@/types/api";

export interface PayPalOrderRequest {
  amount: string;
  referenceId?: string;
  userId?: number;
  shippingAddress?: any;
  billingAddress?: any;
  products?: Array<{
    productId: number;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }>;
  shippingMethod?: string;
  shippingCost?: number;
  paymentMethod?: string;
}

export interface PayPalOrderResponse {
  orderId: string;
  links: Array<{
    href: string;
    rel: string;
    method?: string;
  }>;
  error?: string;
}

export interface PayPalCaptureResponse {
  success: boolean;
  status: string;
  data: {
    status: string;
    id?: string;
    purchase_units?: Array<{
      reference_id?: string;
      payments?: string;
    }>;
  };
  error?: string;
}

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

import request from "@/service/request";

export interface OrderDetail {
  userId: number;
  shippingAddressId: number;
  paymentMethod: string;
}

export const createOrder = async (orderDetail: OrderDetail) => {
  const response = await request.post("/api/Order/createOrder", orderDetail);

  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to create order. Please try again"
    );
  }

  return result;
};

export const getOrderDetail = async (id: number) => {
  const response = await request.get("/api/Order/getOrderDetail", id);

  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to create order. Please try again"
    );
  }

  return result;
};

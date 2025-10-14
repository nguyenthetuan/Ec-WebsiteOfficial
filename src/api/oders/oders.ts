import request from "@/service/request";

export interface oderParams {
  userId: number;
}

export interface oderDetailParams {
  id: number;
}

export const getOrdersByUser = async (params: oderParams) => {
  const response = await request.get(
    `/api/Order/getOrdersByUser?userId=${params.userId}`
  );
  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to fetch products. Please try again"
    );
  }
  return result;
};

export const getOderDetail = async (params: oderDetailParams) => {
  const response = await request.get(
    `/api/Order/getOrderDetail?orderId=${params.id}`
  );
  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to fetch product. Please try again"
    );
  }

  return result;
};

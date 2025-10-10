import request from "@/service/request";

export interface AddProductToCartParams {
  userId: number;
  productId: number;
}

export const getCartDetail = async (userId: number) => {
  const response = await request.get(`/api/Cart/getCartDetail`, { userId });

  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to fetch cart. Please try again"
    );
  }

  return result;
};

export const addProductToCart = async (params: AddProductToCartParams) => {
  const response = await request.post(`/api/Cart/addProductToCart`, {}, params);

  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to add product to cart. Please try again"
    );
  }

  return result;
};

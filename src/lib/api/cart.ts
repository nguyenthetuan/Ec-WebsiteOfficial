import request from "@/service/request";
import { AddCartResponse, CartData } from "@/types/cart";

const BASE_PATH = "/api/Cart";

export async function getCart(userId: number) {
  return request.get<CartData>(`${BASE_PATH}/getCartDetail`, { userId });
}

export async function addProductToCart(userId: number, productId: number) {
  const data = await request.post<AddCartResponse>(
    `${BASE_PATH}/addProductToCart`,
    {},
    { userId, productId }
  );
  if (!data.Success) console.log("ERRORSSS");
  return data;
}

export async function removeProductFromCart(
  userId: number,
  productIds: number[]
) {
  return request.post<CartData>(
    `${BASE_PATH}/removeProductsFromCart`,
    productIds,
    {
      userId,
    }
  );
}

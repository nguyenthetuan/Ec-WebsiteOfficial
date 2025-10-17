import request from "@/service/request";
import { CartData } from "@/types/cart";

const BASE_PATH = "/api/Cart";

export async function getCart(userId: number) {
  return request.get<CartData>(`${BASE_PATH}/getCartDetail`, { userId });
}

export async function addProductToCart(userId: number, productId: number) {
  return request.post<CartData>(
    `${BASE_PATH}/addProductToCart`,
    {},
    { userId, productId }
  );
}

export async function removeProductFromCart(userId: number, productId: number) {
  return request.delete<CartData>(`${BASE_PATH}/removeProductFromCart`, {
    userId,
    productId,
  });
}

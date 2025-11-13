import request from "@/service/request";
import { AddCartResponse, CartData } from "@/types/cart";

const BASE_PATH = "/api/Cart";

export async function getCart(userId: number, token: string) {
  console.log("TOKEN: ", token);
  return await request.get<CartData>(
    `${BASE_PATH}/getCartDetail`,
    { userId },
    { headers: { Token: token } }
  );
}

export async function addProductToCart(userId: number, productId: number) {
  const data = await request.post<AddCartResponse>(
    `${BASE_PATH}/addProductToCart`,
    {},
    { userId, productId }
  );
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

import { handleApiResponse } from "./helpers";

const BASE_URL = `${process.env.NEXT_PUBLIC_BASE_URL}api/Cart`;

export async function getCart(userId: number) {
  const res = await fetch(`${BASE_URL}/getCartDetail?userId=${userId}`, {
    cache: "no-store",
  });

  return await handleApiResponse(res);
}

export async function addProductToCart(userId: number, productId: number) {
  const res = await fetch(`${BASE_URL}/addProductToCart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, productId }),
  });
  return await handleApiResponse(res);
}

import { handleApiResponse } from "./helpers";

const BASE_URL = `${process.env.NEXT_PUBLIC_BASE_URL}api/Cart`;

export async function getCart(userId: number) {
  const res = await fetch(`${BASE_URL}/getCartDetail?userId=${userId}`, {
    cache: "no-store",
  });

  return await handleApiResponse(res);
}

export async function addProductToCart(userId: number, productId: number) {
  const url = `${BASE_URL}/addProductToCart?userId=${userId}&productId=${productId}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await handleApiResponse(res);
}

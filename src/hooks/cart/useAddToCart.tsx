import { addProductToCart, AddProductToCartParams } from "@/api/cart";
import { useMutation } from "@tanstack/react-query";

export function useAddToCart() {
  return useMutation({
    mutationFn: (params: AddProductToCartParams) => addProductToCart(params),
  });
}

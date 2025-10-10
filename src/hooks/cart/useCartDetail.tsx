import { getCartDetail } from "@/api/cart";
import { useQuery } from "@tanstack/react-query";

export const useCartDetail = (userId: number) => {
  return useQuery({
    queryKey: ["cart-detail", userId],
    queryFn: () => getCartDetail(userId),
    enabled: !!userId,
  });
};

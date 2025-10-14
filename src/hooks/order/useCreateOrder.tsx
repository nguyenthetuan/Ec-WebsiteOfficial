import { createOrder, type OrderDetail } from "@/api/order";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";

export const useCreateOrder = (
  options?: UseMutationOptions<any, unknown, OrderDetail>
) => {
  return useMutation({
    mutationFn: (orderDetail: OrderDetail) => createOrder(orderDetail),
    ...options,
  });
};

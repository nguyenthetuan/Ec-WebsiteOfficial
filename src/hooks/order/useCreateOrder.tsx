import { createOrder, type OrderDetail } from "@/api/order";
import { useMutation } from "@tanstack/react-query";

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: (orderDetail: OrderDetail) => createOrder(orderDetail),
  });
};

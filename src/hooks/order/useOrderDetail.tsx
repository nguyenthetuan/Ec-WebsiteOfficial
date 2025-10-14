import { getOrderDetail } from "@/api/order";
import { useQuery } from "@tanstack/react-query";

export const useOrderDetail = (id: number) => {
  return useQuery({
    queryKey: ["order-detail", id],
    queryFn: () => getOrderDetail(id),
    enabled: !!id,
  });
};

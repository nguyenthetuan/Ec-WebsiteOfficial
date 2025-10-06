import { useQuery } from "@tanstack/react-query";
import { getProductDetail } from "@/api/product/product";

export const useProductDetail = (id: number) => {
  return useQuery({
    queryKey: ["product-detail", id],
    queryFn: () => getProductDetail(id),
    enabled: !!id,
  });
};

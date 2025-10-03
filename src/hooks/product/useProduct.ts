import { getProductPaging } from "@/api/home/product";
import { useQuery, QueryFunctionContext } from "@tanstack/react-query";
import type { ProductParams } from "@/api/home/product";

export const useProduct = (params: ProductParams) => {
  return useQuery({
    queryKey: ["product-paging", params] as const,
    queryFn: ({
      queryKey,
    }: QueryFunctionContext<["product-paging", ProductParams]>) => {
      const [, params] = queryKey;
      return getProductPaging(params);
    },
    staleTime: 5 * 60 * 1000,
  });
};

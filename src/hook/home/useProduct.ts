import { getProductPaging } from "@/api/home/product";
import { useQuery, QueryFunctionContext } from "@tanstack/react-query";

type ProductParams = {
  nameSearch?: string;
  market?: string;
  pageSize: number;
  pageIndex: number;
};

export const useProduct = (params?: ProductParams) => {
  return useQuery({
    queryKey: ["productPaging", params] as const,
    queryFn: ({
      queryKey,
    }: QueryFunctionContext<["productPaging", ProductParams | undefined]>) => {
      const [_key, params] = queryKey;
      return getProductPaging(params);
    },
    staleTime: 5 * 60 * 1000,
  });
};

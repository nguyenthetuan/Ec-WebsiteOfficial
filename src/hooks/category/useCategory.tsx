import { getCategories } from "@/api/category";
import { useQuery, QueryFunctionContext } from "@tanstack/react-query";

interface Params {
  pageSize: number;
  pageIndex: number;
}

export const useCategory = (params: Params) => {
  return useQuery({
    queryKey: ["category-paging", params] as const,
    queryFn: ({
      queryKey,
    }: QueryFunctionContext<["category-paging", Params]>) => {
      const [, params] = queryKey;
      return getCategories(params);
    },
    staleTime: 5 * 60 * 1000,
  });
};

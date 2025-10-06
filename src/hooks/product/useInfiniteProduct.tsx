import { getProductPaging } from "@/api/product/product";
import { QueryFunctionContext, useInfiniteQuery } from "@tanstack/react-query";
import type { ProductParams } from "@/api/product/product";

export const useInfiniteProduct = (params: ProductParams) => {
  return useInfiniteQuery({
    queryKey: ["product-paging", params] as const,

    initialPageParam: 1,

    queryFn: async ({
      pageParam,
      queryKey,
    }: QueryFunctionContext<["product-paging", ProductParams], number>) => {
      const [, baseParams] = queryKey;
      return getProductPaging({
        ...baseParams,
        pageIndex: pageParam, // current page index
      });
    },

    getNextPageParam: (lastPage, allPages) => {
      const total = lastPage.totalRow; // API must return this
      const loaded = allPages.reduce(
        (sum, page) => sum + (page?.Data?.length || 0),
        0
      );

      return loaded < total ? allPages.length + 1 : undefined;
    },

    staleTime: 5 * 60 * 1000,
  });
};

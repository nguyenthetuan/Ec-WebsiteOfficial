import {
  getOderDetail,
  getOrdersByUser,
  oderDetailParams,
  oderParams,
} from "@/api/oders/oders";
import { useQuery, QueryFunctionContext } from "@tanstack/react-query";

export const useOder = (params: oderParams) => {
  return useQuery({
    queryKey: ["oder-byuser", params] as const,
    queryFn: ({
      queryKey,
    }: QueryFunctionContext<["oder-byuser", oderParams]>) => {
      const [, params] = queryKey;
      return getOrdersByUser(params);
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useOderDetail = (params: oderDetailParams) => {
  return useQuery({
    queryKey: ["oder-detail", params] as const,
    queryFn: ({
      queryKey,
    }: QueryFunctionContext<["oder-detail", oderDetailParams]>) => {
      const [, params] = queryKey;
      return getOderDetail(params);
    },
    staleTime: 5 * 60 * 1000,
  });
};

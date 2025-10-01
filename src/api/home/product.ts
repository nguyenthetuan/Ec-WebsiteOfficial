import request from "@/service/request";

export const getProductPaging = async (params: {
  nameSearch?: string;
  market?: string;
  pageSize: number;
  pageIndex: number;
}) => {
  const response = await request.get(
    `/api/Product/getProductPaging?nameSearch=${params.nameSearch}&market=${params.market}&pageIndex=${params.pageIndex}&pageSize=${params.pageSize}`
  );
  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to fetch managers. Please try again"
    );
  }
  return result;
};

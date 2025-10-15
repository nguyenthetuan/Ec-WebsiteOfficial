import request from "@/service/request";

interface Params {
  pageSize: number;
  pageIndex: number;
}

export const getCategories = async (params: Params) => {
  console.log(params);
  const response = await request.get(`/api/Category/getCategoryPaging`, params);

  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to fetch cart. Please try again"
    );
  }

  return result;
};

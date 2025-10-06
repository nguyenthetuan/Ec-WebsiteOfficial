import request from "@/service/request";

export interface ProductParams {
  nameSearch?: string;
  categoryId?: string;
  market?: string;
  pageSize: number;
  pageIndex: number;
}

export const getProductPaging = async (params: ProductParams) => {
  const response = await request.get(`/api/Product/getProductPaging`, params);

  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to fetch products. Please try again"
    );
  }

  return result;
};

export const getProductDetail = async (id: number) => {
  const response = await request.get(`/api/Product/getProductDetail`, { id });
  const result = response.Data;
  if (!response.Success) {
    throw new Error(
      result?.Message || "Failed to fetch product. Please try again"
    );
  }

  return result;
};

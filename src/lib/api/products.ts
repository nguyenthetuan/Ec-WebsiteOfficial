import request from "@/service/request";
import type { ApiResponse } from "@/types/api";
import { Product } from "@/types/product";

const BASE_PATH = "/api/Product";

interface SearchParams {
  categoryId?: string;
  nameSearch?: string;
  market?: string;
  pageIndex: string;
  pageSize: string;
}

/* -----------------------------  GET ALL PRODUCTS  ----------------------------- */
export async function getAllProducts(
  params: SearchParams,
  token: string
): Promise<ApiResponse<Product[]>> {
  return await request.get(`${BASE_PATH}/getProductPaging`, params, {
    headers: { Token: token },
  });
}

/* -----------------------------  GET PRODUCT DETAIL  ----------------------------- */
export async function getProductDetail(
  id: string,
  token: string
): Promise<ApiResponse<Product>> {
  return await request.get(
    `${BASE_PATH}/getProductDetail`,
    { id },
    { headers: { Token: token } }
  );
}

/* -----------------------------  GET DHL RATES  ----------------------------- */
export async function getDHLDetails(id: string): Promise<ApiResponse<Product>> {
  return await request.get(`${BASE_PATH}/getProductDetailDHL?id=${id}`);
}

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
  params: SearchParams
): Promise<ApiResponse<Product[]>> {
  return await request.get(`${BASE_PATH}/getProductPaging`, params);
}

/* -----------------------------  GET PRODUCT DETAIL  ----------------------------- */
export async function getProductDetail(
  id: string
): Promise<ApiResponse<Product>> {
  return await request.get(`${BASE_PATH}/getProductDetail`, { id });
}

/* -----------------------------  GET DHL RATES  ----------------------------- */
export async function getDHLDetails(id: string): Promise<ApiResponse<Product>> {
  return await request.get(`${BASE_PATH}/getProductDetailDHL?id=${id}`);
}

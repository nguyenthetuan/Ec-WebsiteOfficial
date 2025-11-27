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

/* -----------------------------  SEARCH PRODUCTS BY IMAGE  ----------------------------- */
export async function searchProductsByImage(
  imageFile: Blob,
  pageIndex: string = "1",
  pageSize: string = "40"
): Promise<ApiResponse<Product[]>> {
  const formData = new FormData();
  formData.append("SearchType", "photo");
  formData.append(
    "ImageFile",
    imageFile,
    imageFile instanceof File ? imageFile.name : "photo-search.jpg"
  );
  formData.append("pageIndex", pageIndex);
  formData.append("pageSize", pageSize);

  const response = await fetch(`http://207.148.66.204:8001/api/findPhoto`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Photo search request failed: ${response.statusText}`);
  }

  return (await response.json()) as ApiResponse<Product[]>;
}

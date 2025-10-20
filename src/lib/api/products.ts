import request from "@/service/request";

const BASE_PATH = "/api/Product";

interface SearchParams {
  categoryId?: string;
  nameSearch?: string;
  market?: string;
  pageIndex: string;
  pageSize: string;
}

/* -----------------------------  GET ALL PRODUCTS  ----------------------------- */
export async function getAllProducts(params: SearchParams) {
  return request.get(`${BASE_PATH}/getProductPaging`, params);
}

/* -----------------------------  GET PRODUCT DETAIL  ----------------------------- */
export async function getProductDetail(id: string) {
  return request.get(`${BASE_PATH}/getProductDetail`, { id });
}

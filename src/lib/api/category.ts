import request from "@/service/request";
import { ApiResponse } from "./helpers";
import { Category } from "@/types/category";

interface SearchParams {
  pageSize: number;
  pageIndex: number;
}

const BASE_PATH = "/api/Category";

export async function getAllCategories(
  params: SearchParams
): Promise<ApiResponse<Category[]>> {
  return request.get(`${BASE_PATH}/getCategoryPaging`, params);
}

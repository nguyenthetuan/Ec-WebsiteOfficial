import request from "@/service/request";

interface SearchParams {
  pageSize: number;
  pageIndex: number;
}

const BASE_PATH = "/api/Category";

export async function getAllCategories(params: SearchParams) {
  return request.get(`${BASE_PATH}/getCategoryPaging`, params);
}

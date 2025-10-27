import request from "@/service/request";

const BASE_PATH = "/api/Faq";

interface SearchParams {
  searchKeyword?: string;
  pageIndex: string;
  pageSize: string;
}

export async function getAllFAQs(params: SearchParams) {
  return await request.get(`${BASE_PATH}/getFaqPaging`, params);
}

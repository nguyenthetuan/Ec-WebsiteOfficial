import request from "@/service/request";

interface GetSupplierPagingParams {
  userId: number;
  pageIndex: number;
  pageSize: number;
}

const BASE_PATH = "/api/SearchHistory";
export async function getSupplierPaging({
  userId,
  pageIndex,
  pageSize,
}: GetSupplierPagingParams) {
  const url = `${BASE_PATH}/getSearchHistory`;
  const params = { userId, pageIndex, pageSize };
  return await request.post(url, "", { params });
}
